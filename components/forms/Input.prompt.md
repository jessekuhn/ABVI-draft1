Text entry for membership applications, newsletter sign-up and event registration.

```jsx
<Input label="E-Mail Adresse" required type="email" placeholder="name@student.uibk.ac.at" />
<Input label="Nachricht" multiline rows={5} hint="Optional" />
<Input label="Matrikelnummer" error="Bitte gib eine gültige Matrikelnummer an." />
```

The label is always uppercase micro-caps; required fields get a Brown asterisk. Focus draws a Brown border plus a soft ring — never a browser default outline.
