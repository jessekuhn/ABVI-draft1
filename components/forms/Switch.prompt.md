Settings that apply the moment they are flipped — e.g. "Nur Mitglieder-Events anzeigen".

```jsx
<Switch label="Nur bevorstehende Events" defaultChecked onChange={e => setUpcoming(e.target.checked)} />
```

Brown track when on. Never use a Switch inside a form that needs a submit — that is `Checkbox`.
