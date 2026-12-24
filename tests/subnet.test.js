import { test } from "node:test";
import assert from "node:assert/strict";
import { ipToInt, intToIp, calculateSubnet } from "../public/tools/subnet.js";

test("ipToInt() and intToIp() convert both ways", () => {
  assert.equal(ipToInt("192.168.1.1"), 3232235777);
  assert.equal(intToIp(3232235777), "192.168.1.1");
});

test("calculateSubnet(): 192.168.1.10/24", () => {
  const info = calculateSubnet("192.168.1.10/24");
  assert.equal(info.network, "192.168.1.0");
  assert.equal(info.broadcast, "192.168.1.255");
  assert.equal(info.mask, "255.255.255.0");
  assert.equal(info.firstHost, "192.168.1.1");
  assert.equal(info.lastHost, "192.168.1.254");
  assert.equal(info.hosts, 254);
});

test("calculateSubnet(): 10.0.0.5/8 is a big network", () => {
  const info = calculateSubnet("10.0.0.5/8");
  assert.equal(info.network, "10.0.0.0");
  assert.equal(info.broadcast, "10.255.255.255");
  assert.equal(info.hosts, 16777214);
});

test("calculateSubnet(): 192.168.1.130/26 uses blocks of 64", () => {
  const info = calculateSubnet("192.168.1.130/26");
  assert.equal(info.network, "192.168.1.128");
  assert.equal(info.broadcast, "192.168.1.191");
  assert.equal(info.mask, "255.255.255.192");
  assert.equal(info.hosts, 62);
});

test("calculateSubnet(): /30 has only 2 usable hosts", () => {
  const info = calculateSubnet("172.16.5.4/30");
  assert.equal(info.network, "172.16.5.4");
  assert.equal(info.firstHost, "172.16.5.5");
  assert.equal(info.lastHost, "172.16.5.6");
  assert.equal(info.broadcast, "172.16.5.7");
  assert.equal(info.hosts, 2);
});

test("calculateSubnet(): /32 is a single host", () => {
  const info = calculateSubnet("8.8.8.8/32");
  assert.equal(info.hosts, 1);
  assert.equal(info.firstHost, "8.8.8.8");
});

test("calculateSubnet(): bad input gives null", () => {
  assert.equal(calculateSubnet("300.1.1.1/24"), null);
  assert.equal(calculateSubnet("192.168.1.1/33"), null);
  assert.equal(calculateSubnet("192.168.1.1"), null);
  assert.equal(calculateSubnet("192.168.1.1/ab"), null);
  assert.equal(calculateSubnet(""), null);
});
