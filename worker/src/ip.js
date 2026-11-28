// Pure IP normalization for quota identities. Kept out of index.js so it can
// be unit-tested without Workers runtime APIs.

function parseIpv4(ip) {
  const m = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(ip);
  if (!m) return null;
  const parts = m.slice(1).map(Number);
  return parts.every((n) => n <= 255) ? parts : null;
}

function parseIpv6(ip) {
  if (!ip.includes(":") || !/^[0-9a-fA-F:.]+$/.test(ip)) return null;
  let str = ip.toLowerCase();

  // Embedded IPv4 tail (e.g. ::ffff:192.0.2.1) becomes two hextets.
  if (str.includes(".")) {
    const cut = str.lastIndexOf(":");
    if (cut < 0) return null;
    const v4 = parseIpv4(str.slice(cut + 1));
    if (!v4) return null;
    const hi = ((v4[0] << 8) | v4[1]).toString(16);
    const lo = ((v4[2] << 8) | v4[3]).toString(16);
    str = str.slice(0, cut + 1) + hi + ":" + lo;
  }

  const halves = str.split("::");
  if (halves.length > 2) return null;
  const left = halves[0] ? halves[0].split(":") : [];
  const right = halves.length === 2 && halves[1] ? halves[1].split(":") : [];
  if (halves.length === 1 && left.length !== 8) return null;
  if (halves.length === 2 && left.length + right.length > 7) return null;
  const groups = [
    ...left,
    ...Array(8 - left.length - right.length).fill("0"),
    ...right,
  ];
  if (groups.length !== 8 || !groups.every((g) => /^[0-9a-f]{1,4}$/.test(g))) return null;
  return groups.map((g) => parseInt(g, 16));
}

// IPv6 visitors usually control a /64, so quota identities must ignore the
// interface bits. IPv4 stays unchanged; unparseable values fall back to raw.
export function normalizeIp(ip) {
  const raw = typeof ip === "string" ? ip : String(ip ?? "");
  const value = raw.trim();
  if (!value) return raw;
  if (parseIpv4(value)) return value;
  const groups = parseIpv6(value);
  if (!groups) return raw;
  return groups.slice(0, 4).map((g) => g.toString(16)).join(":") + ":0:0:0:0";
}
