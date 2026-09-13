/* Liest den öffentlichen ICS-Kalender aus Webling und rendert die nächsten Termine.
   Läuft nur, wenn Webling CORS erlaubt (Access-Control-Allow-Origin). Sonst bleibt
   der statische Hinweis mit Abo-Link und Portal-Button stehen. */
(function () {
  var ICS = 'https://abvinnsbruck.webling.ch/calendar/ics/0hp4P1DbWZ41g30U.ics';
  var MAX = 6;
  var box = document.getElementById('cal');
  if (!box) return;
  var list = box.querySelector('[data-cal-list]');
  var state = box.querySelector('[data-cal-state]');

  function unfold(t) { return t.replace(/\r\n/g, '\n').replace(/\n[ \t]/g, ''); }
  function unesc(v) { return v.replace(/\\n/gi, ' ').replace(/\\,/g, ',').replace(/\\;/g, ';').replace(/\\\\/g, '\\'); }

  function parseDate(v) {
    var m = v.match(/(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2})(\d{2}))?/);
    if (!m) return null;
    var d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3], +(m[4] || 0), +(m[5] || 0), +(m[6] || 0)));
    return { date: d, allDay: !m[4] };
  }

  function parse(text) {
    var out = [], cur = null;
    unfold(text).split('\n').forEach(function (line) {
      if (line === 'BEGIN:VEVENT') { cur = {}; return; }
      if (line === 'END:VEVENT') { if (cur && cur.start) out.push(cur); cur = null; return; }
      if (!cur) return;
      var i = line.indexOf(':');
      if (i < 0) return;
      var key = line.slice(0, i).split(';')[0].toUpperCase();
      var val = line.slice(i + 1);
      if (key === 'SUMMARY') cur.title = unesc(val);
      else if (key === 'LOCATION') cur.place = unesc(val);
      else if (key === 'DTSTART') cur.start = parseDate(val);
      else if (key === 'DTEND') cur.end = parseDate(val);
    });
    return out;
  }

  var DAYS = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
  function fmtDay(d) {
    return DAYS[d.getDay()] + ', ' + String(d.getDate()).padStart(2, '0') + '.' +
      String(d.getMonth() + 1).padStart(2, '0') + '.' + d.getFullYear();
  }
  function fmtTime(d) {
    return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  }

  function render(events) {
    var now = Date.now();
    var up = events.filter(function (e) { return e.start.date.getTime() >= now - 36e5; })
      .sort(function (a, b) { return a.start.date - b.start.date; })
      .slice(0, MAX);
    if (!up.length) { state.textContent = 'Derzeit sind keine Termine eingetragen. Alle kommenden Veranstaltungen findest du im Mitgliederportal.'; return; }
    state.remove();
    list.innerHTML = up.map(function (e) {
      var d = e.start.date, when = fmtDay(d);
      var time = e.start.allDay ? 'Ganztägig' : fmtTime(d) + (e.end && !e.end.allDay ? '–' + fmtTime(e.end.date) : ' Uhr');
      var meta = [];
      meta.push('<b>Wann:</b> ' + time);
      if (e.place) meta.push('<b>Wo:</b> ' + e.place.replace(/</g, '&lt;'));
      return '<div class="evt"><div class="evt__when">' + when + '</div><div><h3>' +
        (e.title || 'Veranstaltung').replace(/</g, '&lt;') + '</h3><p class="evt__meta">' +
        meta.join(' · ') + '</p></div></div>';
    }).join('');
  }

  state.textContent = 'Termine werden geladen …';
  fetch(ICS, { cache: 'no-store' })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
    .then(function (t) { render(parse(t)); })
    .catch(function () {
      state.innerHTML = 'Die Termine können hier nicht automatisch angezeigt werden. ' +
        'Abonniere den Kalender oder sieh im <a href="https://abvinnsbruck.webling.ch/portal#/upcoming_events" rel="noopener">Mitgliederportal</a> nach.';
    });
})();
