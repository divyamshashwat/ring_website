// Finds the pre-installed Chromium (its folder name changes with the Playwright version).
import { existsSync, readdirSync } from 'node:fs';
export function chromiumPath() {
  if (process.env.CHROMIUM_PATH) return process.env.CHROMIUM_PATH;
  const root = '/opt/pw-browsers';
  for (const dir of readdirSync(root).filter((d) => /^chromium-\d+$/.test(d)).sort().reverse()) {
    for (const sub of ['chrome-linux64/chrome', 'chrome-linux/chrome']) if (existsSync(`${root}/${dir}/${sub}`)) return `${root}/${dir}/${sub}`;
  }
  return undefined;
}
