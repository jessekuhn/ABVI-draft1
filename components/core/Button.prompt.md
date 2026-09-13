The standard ABV action control — use for every clickable action; `variant="primary"` (Brown) for the one main action per view.

```jsx
<Button variant="primary" size="md" onClick={register}>Mitglied werden</Button>
<Button variant="secondary" iconRight={<Icon name="arrow-right" size={16} />}>Zu unseren Events</Button>
<Button variant="inverse" href="/mitgliedschaft">Jetzt beitreten</Button>
```

Variants: `primary` (Brown fill), `secondary` (Gunmetal hairline outline, inverts to solid on hover), `ghost` (Brown text, tinted hover), `inverse` (white fill, for Gunmetal/Oxford Blue panels — pair with a `.on-dark` container). `size="sm"` switches the label to uppercase micro-caps with `--tracking-caps`; use it for filter/toolbar actions, never for a hero CTA. Pass `href` to render an anchor.
