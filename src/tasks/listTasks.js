import { readTasks } from '../taskStore.js';

export async function listTasks(req, res) {
  res.status(200).json(await readTasks());
}
