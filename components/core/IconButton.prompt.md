Icon-only action button; always pass `label` for accessibility.

```jsx
<IconButton icon={<Icon name="search" size={18} />} label="Suche" variant="ghost" />
<IconButton icon={<Icon name="instagram" size={18} />} label="Instagram" variant="outline" round />
```

`variant="solid"` fills with Brown and should be reserved for one action per surface. Minimum size is 34px (`sm`); use `md` (44px) for anything touch-reachable.
