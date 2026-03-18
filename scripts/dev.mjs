import { spawn } from "node:child_process";
import path from "node:path";

const root = process.cwd();
const serverDir = path.join(root, "server");
const clientDir = path.join(root, "client");

function run(cmd, args, { cwd, env }) {
  return spawn(cmd, args, {
    cwd,
    env,
    stdio: "inherit",
    shell: false,
  });
}

function wait(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function startServerWithRetry(startPort, clientOrigin, maxTries = 50) {
  for (let i = 0; i < maxTries; i++) {
    const port = startPort + i;
    const child = run("node", ["src/server.js"], {
      cwd: serverDir,
      env: { ...process.env, PORT: String(port), CLIENT_ORIGIN: clientOrigin },
    });

    let exited = false;
    let exitCode = 0;
    child.once("exit", (code) => {
      exited = true;
      exitCode = code ?? 0;
    });

    await wait(700);
    if (!exited) return { child, port };

    // If it exited quickly, assume port conflict or config issue — try next port.
    if (exitCode !== 0) continue;
  }
  throw new Error("Unable to start server (no free port found)");
}

async function startClientWithRetry(startPort, apiBase, maxTries = 50) {
  for (let i = 0; i < maxTries; i++) {
    const port = startPort + i;
    const child = run(
      "npm",
      ["run", "dev", "--", "--port", String(port), "--strictPort"],
      { cwd: clientDir, env: { ...process.env, VITE_API_BASE_URL: apiBase } }
    );

    let exited = false;
    let exitCode = 0;
    child.once("exit", (code) => {
      exited = true;
      exitCode = code ?? 0;
    });

    await wait(700);
    if (!exited) return { child, port };
    if (exitCode !== 0) continue;
  }
  throw new Error("Unable to start client (no free port found)");
}

const apiStart = Number(process.env.CHATTY_SERVER_PORT || 5050);
const clientStart = Number(process.env.CHATTY_CLIENT_PORT || 5173);

// Start server first. In dev, API CORS accepts any localhost port.
const server = await startServerWithRetry(apiStart, "http://localhost:0");
const apiBase = `http://localhost:${server.port}`;

// Start client with correct API base.
const client = await startClientWithRetry(clientStart, apiBase);
const clientOrigin = `http://localhost:${client.port}`;

console.log("");
console.log("Chatty dev ports (auto-selected)");
console.log(`- API:    ${apiBase}`);
console.log(`- Client: ${clientOrigin}`);
console.log("");

process.on("SIGINT", () => {
  try {
    server.child.kill("SIGTERM");
  } catch {}
  try {
    client.child.kill("SIGTERM");
  } catch {}
  process.exit(0);
});

