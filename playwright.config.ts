import { createServer } from 'node:net';
import type { AddressInfo } from 'node:net';
import { defineConfig, devices } from '@playwright/test';

/** Ask the OS for a free port (listen on 0). */
function freePort(): Promise<number> {
  return new Promise((resolve, reject) => {
    const server = createServer();
    server.on('error', reject);
    server.listen(0, () => {
      const { port } = server.address() as AddressInfo;
      server.close(() => resolve(port));
    });
  });
}

// Workers re-evaluate this file, so the chosen port is exported through the
// environment to keep it identical across processes.
process.env.DISP_PORT ||= String(await freePort());
const port = Number(process.env.DISP_PORT);
const baseURL = `http://localhost:${port}/`;

export default defineConfig({
  testDir: 'e2e',
  reporter: 'list',
  use: { baseURL, serviceWorkers: 'block' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: `npm run build && npx vite preview --port ${port} --strictPort`,
    url: baseURL,
    // The build must use the default base path regardless of the caller's shell.
    env: { VITE_BASE: '/' },
    reuseExistingServer: false,
    timeout: 180_000,
  },
});
