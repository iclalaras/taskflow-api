import settings from '../app.json' with { type: 'json' };
import { app } from './app.js';

const { port: defaultPort, tasksPath } = settings;
const port = Number(process.env.PORT ?? defaultPort);

app.listen(port, (error) => {
  if (error) {
    console.error('Sunucu başlatılamadı.', error.message);
    process.exitCode = 1;
    return;
  }
  console.log(`TaskFlow hazır: http://localhost:${port}${tasksPath}`);
});
