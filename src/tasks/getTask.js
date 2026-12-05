import { readTasks } from '../taskStore.js';

export async function getTask(req, res) {
  const { id } = req.params;
  const tasks = await readTasks();
  const task = tasks.find((item) => item.id === id);

  if (!task) return res.status(404).json({ error: 'Görev bulunamadı.' });
  res.status(200).json(task);
}
