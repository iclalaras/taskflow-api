import { randomUUID } from 'node:crypto';
import { changeTasks } from '../taskStore.js';
import { requiredFields, validateFields } from './validateFields.js';

export async function createTask(req, res) {
  const { body, baseUrl } = req;
  const error = validateFields(body, requiredFields);
  if (error) return res.status(400).json({ error });

  const now = new Date().toISOString();
  const task = {
    id: randomUUID(),
    priority: 'medium',
    status: 'pending',
    ...body,
    createdAt: now,
    updatedAt: now,
  };
  await changeTasks((tasks) => {
    tasks.push(task);
    return task;
  });
  res.location(`${baseUrl}/${task.id}`).status(201).json(task);
}
