Short, self-dismissing feedback after an action — registration sent, newsletter confirmed.

```jsx
<ToastStack>
  <Toast tone="positive" title="Anmeldung erhalten" onDismiss={drop}>
    Du bekommst die Bestätigung per E-Mail.
  </Toast>
</ToastStack>
```

The tone shows as a 3px vertical bar on the left — the only place the system uses a coloured edge accent. Keep the message to one sentence.
