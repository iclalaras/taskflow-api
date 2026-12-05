import assert from 'node:assert/strict';
import { once } from 'node:events';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import http from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before, test } from 'node:test';
import settings from '../app.json' with { type: 'json' };

let directory, server, base, tasksUrl;
const fields = { project: 'Portal', title: 'Şifre sıfırlama', description: 'Bağlantı gönder', assignee: 'Deniz' };

before(async () => {
  directory = await mkdtemp(join(tmpdir(), 'taskflow-test-'));
  process.env.TASKS_FILE = join(directory, 'tasks.json');
  await writeFile(process.env.TASKS_FILE, '[]');
  const { app } = await import('../src/app.js');
  server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  base = `http://127.0.0.1:${server.address().port}`;
  tasksUrl = base + settings.tasksPath;
});

after(async () => {
  if (server?.listening) await new Promise((resolve) => server.close(resolve));
  if (directory) await rm(directory, { recursive: true, force: true });
});

function send(method, url, fields) {
  return fetch(url, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(fields),
  });
}

test('Boş listede Postman ve tarayıcı görev olmadığı mesajını alır', async () => {
  const api = await fetch(tasksUrl);
  assert.equal(api.status, 200);
  assert.deepEqual(await api.json(), { message: 'Henüz görev yok.' });

  const page = await fetch(tasksUrl, { headers: { Accept: 'text/html' } });
  assert.equal(page.status, 200);
  assert.match(page.headers.get('content-type'), /text\/html/);
  assert.match(await page.text(), /<p>Henüz görev yok\.<\/p>/);
});

test('Aynı görevin ekleme, listeleme, detay, güncelleme ve silme döngüsü', async () => {
  const creation = await send('POST', tasksUrl, fields);
  assert.equal(creation.status, 201);
  const task = await creation.json();
  const url = tasksUrl + '/' + task.id;
  assert.equal(new URL(creation.headers.get('location'), base).href, url);
  assert.equal(task.status, 'pending');
  assert.equal(task.priority, 'medium');
  assert.equal(task.assignee, 'Deniz');

  const other = await send('POST', tasksUrl, { ...fields, title: 'Diğer görev' });
  assert.equal(other.status, 201);
  const otherTask = await other.json();
  const list = await fetch(tasksUrl);
  assert.equal(list.status, 200);
  assert.deepEqual(await list.json(), [task, otherTask]);
  const detail = await fetch(url);
  assert.equal(detail.status, 200);
  assert.deepEqual(await detail.json(), task);

  const changes = { assignee: 'Ece', status: 'completed', priority: 'high' };
  const update = await send('PATCH', url, changes);
  assert.equal(update.status, 200);
  const updated = await update.json();
  assert.ok(Date.parse(updated.updatedAt) >= Date.parse(task.updatedAt));
  assert.deepEqual(updated, { ...task, ...changes, updatedAt: updated.updatedAt });
  assert.deepEqual(await (await fetch(url)).json(), updated);

  const deletion = await send('DELETE', url);
  assert.equal(deletion.status, 204);
  assert.equal(await deletion.text(), '');
  assert.equal((await fetch(url)).status, 404);
  assert.equal((await send('PATCH', url, changes)).status, 404);
  assert.equal((await send('DELETE', url)).status, 404);
  assert.deepEqual(await (await fetch(tasksUrl)).json(), [otherTask]);
});

test('İstemci hataları 400, bilinmeyen yol 404', async () => {
  assert.equal((await send('POST', tasksUrl, {})).status, 400);
  assert.equal((await send('POST', tasksUrl, { ...fields, priority: 'urgent' })).status, 400);
  const invalid = await fetch(tasksUrl, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{',
  });
  assert.equal(invalid.status, 400);
  assert.equal((await fetch(base + '/bilinmeyen')).status, 404);
});

test('Ana adres görev listesine 302 ile yönlendirir', async () => {
  const response = await fetch(base, { redirect: 'manual' });
  assert.equal(response.status, 302);
  assert.equal(response.headers.get('location'), settings.tasksPath);
});

test('100 Continue ara yanıtından sonra oluşturma 201 ile tamamlanır', async () => {
  const body = JSON.stringify(fields);
  const request = http.request(tasksUrl, {
    method: 'POST',
    headers: {
      Expect: '100-continue', 'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(body),
    },
  });
  const continued = once(request, 'continue');
  const response = once(request, 'response');
  request.flushHeaders();
  await continued;
  request.end(body);
  const [result] = await response;
  result.resume();
  assert.equal(result.statusCode, 201);
});

test('Veri dosyası okunamazsa 500 döner', async () => {
  await rm(process.env.TASKS_FILE);
  const response = await fetch(tasksUrl);
  assert.equal(response.status, 500);
  assert.deepEqual(await response.json(), { error: 'Sunucu isteği tamamlayamadı.' });
});
