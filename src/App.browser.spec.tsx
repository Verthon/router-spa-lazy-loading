import { RouterProvider } from "react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { test, expect } from "vitest";
import { render } from "vitest-browser-react";
import { page, userEvent } from "vitest/browser";

import { router } from "./router";

test("shows auth loading indicator then page content", async () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
    },
  });

  const { getByText, getByRole } = await render(
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  );

  await expect.element(getByText("Authenticating...")).toBeVisible();

  await expect
    .element(getByRole("heading", { name: "Home", level: 1 }))
    .toBeVisible();
});

test("shows loading indicator when navigating between pages", async () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
    },
  });

  const { getByText, getByRole } = await render(
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  );

  await expect
    .element(getByRole("heading", { name: "Home", level: 1 }))
    .toBeVisible();

  const aboutLink = page
    .getByRole("banner")
    .getByRole("link", { name: /about/i });

  await userEvent.click(aboutLink);

  await expect.element(getByText("Loading page...")).toBeVisible();

  await expect
    .element(getByRole("heading", { name: "About", level: 1 }))
    .toBeVisible();
});
