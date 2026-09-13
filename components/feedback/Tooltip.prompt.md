Names an icon-only control or expands an abbreviation (BVH, BAFIT, SoWi).

```jsx
<Tooltip content="Bundesverband der Börsenvereine an Deutschen Hochschulen">
  <span>BVH</span>
</Tooltip>
<Tooltip content="Kalender abonnieren" side="bottom">
  <IconButton icon={<Icon name="calendar-plus" size={18} />} label="Kalender" />
</Tooltip>
```

Appears on hover and on keyboard focus. One line, no wrapping — for anything longer use body copy.
