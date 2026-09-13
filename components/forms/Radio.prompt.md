One choice out of a small, visible set — membership type, attendance format.

```jsx
<RadioGroup legend="Teilnahme">
  <Radio name="mode" value="vor-ort" label="Vor Ort" description="SoWi, Hörsaal 1" defaultChecked />
  <Radio name="mode" value="stream" label="Online via Discord" />
</RadioGroup>
```

Radios share a `name`; `RadioGroup` only handles legend and layout (`direction="row"` for two short options).
