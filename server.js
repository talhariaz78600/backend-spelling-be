import express from 'express';
import cors from 'cors';
import { solverRaw, solver } from './solver.js';
import { webSolver, webSolverLetters } from './webSolver.js';

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/api/status', (req,res)=> res.json(200));

// /api/create?out=abcdef&middle=g
app.get('/api/create', (req,res)=>{
  const { out, middle } = req.query;
  if (!out || !middle || out.length !== 6 || middle.length !== 1) {
    return res.status(400).json({ error: 'Provide 6 outside letters (out) and 1 middle letter (middle).' });
  }
  try {
    const words = solverRaw(middle, out);
    res.json({ words });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.get('/api/create/grouped', (req,res)=>{
  const { out, middle } = req.query;
  if (!out || !middle || out.length !== 6 || middle.length !== 1) {
    return res.status(400).json({ error: 'Provide 6 outside letters (out) and 1 middle letter (middle).' });
  }
  try {
    const grouped = solver(middle, out);
    res.json(grouped);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.get('/api/daily', async (req,res)=>{
  try {
    const data = await webSolverLetters();
    res.json(data);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.get('/api/daily/answers', async (req,res)=>{
  try {
    const grouped = await webSolver();
    res.json(grouped);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

const PORT = process.env.PORT || 3002;
app.listen(PORT, ()=> console.log('Spelling Bee Node API listening on port ' + PORT));
