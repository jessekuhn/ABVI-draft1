Modal for a focused task — registering for an event, confirming a membership application.

```jsx
<Dialog open={open} eyebrow="Anmeldung" title="Börsenführerschein" onClose={() => setOpen(false)}
  footer={<><Button variant="ghost" onClick={close}>Abbrechen</Button><Button>Anmelden</Button></>}>
  <p>Vier Einheiten, mittwochs 18:30–21:00, SoWi Seminarraum 9.</p>
</Dialog>
```

Renders nothing when `open` is false. The scrim is Oxford Blue at 58% with a 14px blur — the one place the system uses blur.
