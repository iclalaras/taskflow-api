import { changeTasks } from '../taskStore.js';

export async function deleteTask(req, res) {
  const { id } = req.params;
  const deleted = await changeTasks((tasks) => {
    const index = tasks.findIndex((item) => item.id === id);
    if (index === -1) return null;
    const [removed] = tasks.splice(index, 1);
    return removed;
  });
  if (!deleted) return res.status(404).json({ error: 'Görev bulunamadı.' });
  res.status(204).end();
}
