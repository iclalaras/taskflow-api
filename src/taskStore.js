import { fileURLToPath } from 'node:url';
import { readFile, rename, rm, writeFile } from 'node:fs/promises';

const tasksFile = process.env.TASKS_FILE ?? fileURLToPath(new URL('../data/tasks.json', import.meta.url));
const temporaryFile = `${tasksFile}.${process.pid}.tmp`;
let lastWrite = Promise.resolve();

export async function readTasks() {
  return JSON.parse(await readFile(tasksFile, 'utf8'));
}

// Eşzamanlı isteklerin aynı eski listeyi okuyup birbirinin değişikliğini silmesini önler.
export function changeTasks(change) {
  const operation = lastWrite.then(async () => {
    const tasks = await readTasks();
    const task = change(tasks);
    if (!task) return null;

    try {
      await writeFile(temporaryFile, JSON.stringify(tasks, null, 2) + '\n');
      await rename(temporaryFile, tasksFile);
    } finally {
      await rm(temporaryFile, { force: true });
    }
    return task;
  });
  lastWrite = operation.catch(() => {});
  return operation;
}
