Switch between sibling views without leaving the page.

```jsx
<Tabs value={tab} onChange={setTab}
  items={[{ value: "next", label: "Bevorstehende Events", count: 3 }, { value: "past", label: "Vergangene Events", count: 64 }]} />
<Tabs variant="pill" value={view} onChange={setView} items={["Liste", "Kalender"]} />
```

The active underline tab is marked with a 2px Brown rule; the pill variant sits on a Cultured track. Controlled only — hold the value in the parent.
