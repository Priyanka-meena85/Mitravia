import test from "node:test";
import assert from "node:assert/strict";
import { isPublicPost } from "../src/lib/post-visibility.ts";

const at = (iso) => Date.parse(iso);

test("drafts are never public, even when the date has passed", () => {
  assert.equal(isPublicPost({ status: "draft", date: "2020-01-01T00:00:00Z" }, at("2026-01-01T00:00:00Z")), false);
});

test("a scheduled post is hidden before its instant and visible at and after it", () => {
  const post = { status: "published", date: "2026-12-25T10:00:00.000Z" };
  assert.equal(isPublicPost(post, at("2026-12-25T09:59:59.999Z")), false);
  assert.equal(isPublicPost(post, at("2026-12-25T10:00:00.000Z")), true);
  assert.equal(isPublicPost(post, at("2027-01-01T00:00:00Z")), true);
});

test("already-published posts stay visible", () => {
  assert.equal(isPublicPost({ status: "published", date: "2025-06-01T00:00:00Z" }, at("2026-12-20T00:00:00Z")), true);
});

test("offsets are compared as absolute instants, not calendar days", () => {
  // 2026-12-25 03:00 in IST is 2026-12-24 21:30 UTC
  const post = { status: "published", date: "2026-12-25T03:00:00+05:30" };
  assert.equal(isPublicPost(post, at("2026-12-24T21:29:59Z")), false);
  assert.equal(isPublicPost(post, at("2026-12-24T21:30:00Z")), true);
});

test("a date-only value is read as 00:00 UTC", () => {
  const post = { status: "published", date: "2026-12-25" };
  assert.equal(isPublicPost(post, at("2026-12-24T23:59:59Z")), false);
  assert.equal(isPublicPost(post, at("2026-12-25T00:00:00Z")), true);
});

test("an unparseable date is not public", () => {
  assert.equal(isPublicPost({ status: "published", date: "not a date" }, at("2026-12-20T00:00:00Z")), false);
});
