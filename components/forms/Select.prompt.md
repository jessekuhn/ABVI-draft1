Single choice from a known list — study programme, semester, event type.

```jsx
<Select label="Studienrichtung" placeholder="Bitte wählen"
  options={["Wirtschaftswissenschaften", "Rechtswissenschaften", "Technik", "Andere"]} />
```

Matches `Input` in height and chrome, so the two line up in a form grid. For more than about a dozen options, prefer a searchable field over a select.
