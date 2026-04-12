import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const sourceDir = path.join(root, "todo", "todo-fullstack", "client", "dist");
const targetDir = path.join(root, "todo-app");

if (!fs.existsSync(sourceDir)) {
  throw new Error(`Todo build output not found at ${sourceDir}`);
}

fs.rmSync(targetDir, { recursive: true, force: true });
fs.mkdirSync(targetDir, { recursive: true });
fs.cpSync(sourceDir, targetDir, { recursive: true });

console.log("Prepared todo-app from todo source build.");
