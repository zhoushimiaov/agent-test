import test from "node:test";
import assert from "node:assert/strict";
import { normalizeIp } from "../src/ip.js";

test("IPv6 addresses in the same /64 normalize identically", () => {
  assert.equal(
    normalizeIp("2001:db8:abcd:12:3456:789a:bcde:f012"),
    normalizeIp("2001:0db8:abcd:0012:ffff:ffff:ffff:ffff")
  );
  assert.equal(normalizeIp("2001:db8:abcd:12::1"), "2001:db8:abcd:12:0:0:0:0");
});

test("IPv6 addresses in different /64s normalize differently", () => {
  assert.notEqual(normalizeIp("2001:db8:abcd:12::1"), normalizeIp("2001:db8:abcd:13::1"));
});

test("IPv4 addresses pass through unchanged", () => {
  assert.equal(normalizeIp("192.0.2.1"), "192.0.2.1");
  assert.equal(normalizeIp("203.0.113.255"), "203.0.113.255");
});

test("malformed addresses fall back without throwing", () => {
  assert.equal(normalizeIp("not-an-ip"), "not-an-ip");
  assert.equal(normalizeIp("2001:db8:::1"), "2001:db8:::1");
  assert.equal(normalizeIp("999.1.1.1"), "999.1.1.1");
  assert.equal(normalizeIp(""), "");
});
