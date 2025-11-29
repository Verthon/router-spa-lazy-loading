# React Router SPA Lazy loading conundrum

## Root cause

Root cause: <https://github.com/remix-run/react-router/issues/12474>

Router v7 simply uses the React.startTransition for the state updates.
**Pre v7** Navigation as urgent state update

**Current** `startTransition` keeps old UI visible while preparing new UI in background

## Workarounds

1. Wrap each element of route in Suspense and add the unique `key` to it

React sees different key, then unmounts old Suspense, mounts new Suspense, then new Suspense boundary triggers fallback properly.

```tsx
<Route
          path="contact"
          element={
            <Suspense key="contact" fallback={<div>Loading page...</div>}>
              <Contact />
            </Suspense>
          }
        />
```

2. DIY Loading state per Layout with useNavigation. useNavigation seems to use the React state <https://github.com/remix-run/react-router/blob/main/packages/react-router/lib/hooks.tsx#L1318>

<https://reactrouter.com/api/hooks/useNavigation#usenavigation>

This hook is **only** available in the:

- framework mode
- data mode

```tsx
import { Outlet, useNavigation } from "react-router";

export default function MainLayout() {
  const navigation = useNavigation();

  return (
    <div>
      {navigation.state === "loading" ? <div> Loading overlay... </div> : null}
      <Outlet />
    </div>
  );
}
```
