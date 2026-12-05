import { readTasks } from '../taskStore.js';

export async function listTasks(req, res) {
  const tasks = await readTasks();
  if (tasks.length > 0) return res.status(200).json(tasks);

  const message = 'Henüz görev yok.';
  res.vary('Accept');
  if (req.accepts(['json', 'html']) === 'html') {
    return res.type('html').send(`<!doctype html><html lang="tr"><meta charset="utf-8"><title>Görevler</title><p>${message}</p></html>`);
  }
  res.json({ message });
}
