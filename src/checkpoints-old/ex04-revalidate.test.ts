import { expect, test } from "vitest";
import { revalidate } from "../lib/revalidate.ts";

test("304 keeps the cached response", () => {
  const cached = {
    body: "Old menu",
    etag: '"menu-v1"',
  };

  expect(
    revalidate(cached, { status: 304 })
  ).toEqual(cached);
});

test("200 updates the cached response", () => {
  const cached = {
    body: "Old menu",
    etag: '"menu-v1"',
  };

  expect(
    revalidate(cached, {
      status: 200,
      body: "New menu",
      etag: '"menu-v2"',
    })
  ).toEqual({
    body: "New menu",
    etag: '"menu-v2"',
  });
});