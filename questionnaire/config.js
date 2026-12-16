// The hospital's code, read from the address after "#": which questions the
// hospital has switched on, for adults and for children. Status writes it into
// the QR code that hangs in the ward. It holds no patient data, and a browser
// never sends the part after "#" to the server.
//
//   #1.<adult>.<child>
//
// Each part is a bit set in base64url: bit i is the i-th main question of the
// ADULT or CHILD list in questions.js. Those lists only ever grow at the end, so
// a code printed for an older hospital release still reads the same.

const toBase64Url = bytes => btoa(String.fromCharCode(...bytes)).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");

function fromBase64Url(text) {
  const binary = atob(text.replaceAll("-", "+").replaceAll("_", "/") + "===".slice((text.length + 3) % 4));
  return Uint8Array.from(binary, ch => ch.charCodeAt(0));
}

export function encodeBits(list, enabledKeys) {
  const bytes = new Uint8Array(Math.ceil(list.length / 8));
  list.forEach((question, i) => { if (enabledKeys.has(question.key)) bytes[i >> 3] |= 1 << (i & 7); });
  return toBase64Url(bytes);
}

export function decodeBits(list, text) {
  const bytes = fromBase64Url(text);
  return new Set(list.filter((_, i) => (bytes[i >> 3] ?? 0) & (1 << (i & 7))).map(question => question.key));
}

export function encodeConfig(adultList, childList, adultKeys, childKeys) {
  return `1.${encodeBits(adultList, adultKeys)}.${encodeBits(childList, childKeys)}`;
}

/** The enabled keys, or null when the address holds no valid hospital code. */
export function decodeConfig(adultList, childList, hash) {
  const match = /^#?1\.([A-Za-z0-9_-]+)\.([A-Za-z0-9_-]+)$/.exec(hash ?? "");
  if (!match) return null;
  try {
    const adult = decodeBits(adultList, match[1]);
    const child = decodeBits(childList, match[2]);
    if (adult.size === 0 && child.size === 0) return null;
    return { adult, child, code: `1.${match[1]}.${match[2]}` };
  } catch {
    return null;
  }
}
