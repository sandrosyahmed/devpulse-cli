export function parseEnvKeys(content) {
  const keys = new Set();
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eqIdx = line.indexOf("=");
    if (eqIdx <= 0) continue;
    const key = line.slice(0, eqIdx).trim();
    if (/^[A-Za-z_][A-Za-z0-9_]*$/.test(key)) {
      keys.add(key);
    }
  }
  return keys;
}

export function diffEnvKeys(exampleContent, actualContent) {
  const expected = parseEnvKeys(exampleContent);
  const present = parseEnvKeys(actualContent);

  const missing = [...expected].filter((k) => !present.has(k)).sort();
  const extra = [...present].filter((k) => !expected.has(k)).sort();

  return {
    ok: missing.length === 0,
    expectedCount: expected.size,
    presentCount: present.size,
    missing,
    extra,
  };
}
