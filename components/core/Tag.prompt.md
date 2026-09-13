Interactive pill for filtering lists (event categories, semesters) or removable selections.

```jsx
<Tag selected onClick={() => setFilter("all")}>Alle</Tag>
<Tag onClick={() => setFilter("vortrag")}>Fachvorträge</Tag>
<Tag onRemove={() => drop("bfs")}>Börsenführerschein</Tag>
```

Pill radius, sentence case — the opposite of `Badge`, which is uppercase and static. Selected state is an Oxford Blue fill, never Brown (Brown is reserved for actions).
