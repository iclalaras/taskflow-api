import { changeTasks } from '../taskStore.js';
import { validateFields } from './validateFields.js';

export async function updateTask(req, res) {
  const { body, params: { id } } = req;
  const error = validateFields(body);
  if (error) return res.status(400).json({ error });

  const task = await changeTasks((tasks) => {
    const index = tasks.findIndex((item) => item.id === id);
    if (index === -1) return null;
    const updated = { ...tasks[index], ...body, updatedAt: new Date().toISOString() };
    tasks[index] = updated;
    return updated;
  });
  if (!task) return res.status(404).json({ error: 'Görev bulunamadı.' });
  res.status(200).json(task);
}
