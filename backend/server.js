import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const PORT = 5000;

const __dirname = path.dirname(fileURLToPath(import.meta.url));

app.use(cors());
app.use(express.json());

const machinesPath = path.join(__dirname, 'machines.json');
const machines = JSON.parse(fs.readFileSync(machinesPath, 'utf-8'));

app.get('/api/machines', (req, res) => {
  res.json(machines);
});

app.get('/api/machines/:id', (req, res) => {
  const machine = machines.find(m => m.id === parseInt(req.params.id));
  if (!machine) {
    return res.status(404).json({ error: 'Machine not found' });
  }
  res.json(machine);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
