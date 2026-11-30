import { spawn } from "node:child_process";
import { once } from "node:events";
import { createServer } from "node:net";
import { fileURLToPath } from "node:url";

const projectRoot = fileURLToPath(new URL("../..", import.meta.url));
const configPath = "scripts/e2e/astro.e2e.config.mjs";
const astroBin = fileURLToPath(new URL("../../node_modules/astro/bin/astro.mjs", import.meta.url));

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function findAvailablePort() {
  const server = createServer();
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  const { port } = server.address();
  server.close();
  await once(server, "close");
  return port;
}

export async function startDevServer() {
  const port = await findAvailablePort();
  const baseUrl = `http://127.0.0.1:${port}`;
  const environment = { ...process.env, ASTRO_TELEMETRY_DISABLED: "1", ASTRO_DEV_BACKGROUND: "1" };
  delete environment.RESEND_API_KEY;
  delete environment.RESEND_FROM_EMAIL;

  const child = spawn(
    process.execPath,
    [astroBin, "dev", "--host", "127.0.0.1", "--port", String(port), "--config", configPath, "--ignore-lock"],
    { cwd: projectRoot, env: environment, stdio: ["ignore", "pipe", "pipe"] },
  );
  let output = "";
  child.stdout.on("data", (chunk) => {
    output += chunk;
  });
  child.stderr.on("data", (chunk) => {
    output += chunk;
  });

  const stop = async () => {
    if (child.exitCode !== null || child.signalCode !== null) return;
    const exited = once(child, "exit");
    child.kill("SIGTERM");
    await Promise.race([exited, wait(5000)]);
    if (child.exitCode === null && child.signalCode === null) child.kill("SIGKILL");
  };

  let ready = false;
  for (let attempt = 0; attempt < 120 && !ready; attempt += 1) {
    if (child.exitCode !== null) throw new Error(`astro dev exited early:\n${output}`);
    ready = await fetch(`${baseUrl}/es/`).then(
      async (response) => {
        await response.text();
        return response.ok;
      },
      () => false,
    );
    if (!ready) await wait(250);
  }

  if (!ready) {
    await stop();
    throw new Error(`astro dev did not become ready:\n${output}`);
  }

  return { baseUrl, stop, output: () => output };
}
