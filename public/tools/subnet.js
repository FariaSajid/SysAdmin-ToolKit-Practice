// Subnet calculator: IP/prefix se network, broadcast, mask aur hosts nikalta hai

import { isValidIPv4 } from "./ip.js";

export function ipToInt(ip) {
  return ip.split(".").reduce((total, part) => total * 256 + Number(part), 0);
}

export function intToIp(number) {
  return [24, 16, 8, 0]
    .map((shift) => Math.floor(number / 2 ** shift) % 256)
    .join(".");
}

export function calculateSubnet(input) {
  const [ip, prefixText, ...extra] = String(input).trim().split("/");
  if (extra.length > 0 || !isValidIPv4(ip) || !/^\d{1,2}$/.test(prefixText || "")) {
    return null;
  }

  const prefix = Number(prefixText);
  if (prefix > 32) {
    return null;
  }

  const blockSize = 2 ** (32 - prefix);
  const network = ipToInt(ip) - (ipToInt(ip) % blockSize);
  const broadcast = network + blockSize - 1;

  let hosts = blockSize - 2;
  let firstHost = network + 1;
  let lastHost = broadcast - 1;

  if (prefix === 31) {
    hosts = 2;
    firstHost = network;
    lastHost = broadcast;
  }
  if (prefix === 32) {
    hosts = 1;
    firstHost = network;
    lastHost = network;
  }

  return {
    network: intToIp(network),
    broadcast: intToIp(broadcast),
    mask: intToIp(2 ** 32 - blockSize),
    firstHost: intToIp(firstHost),
    lastHost: intToIp(lastHost),
    hosts,
    prefix,
  };
}
