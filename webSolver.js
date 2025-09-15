import fetch from 'node-fetch';
import * as cheerio from 'cheerio';

function extractGameData(html) {
  const $ = cheerio.load(html);
  let target = null;
  $('script').each((_, el) => {
    const content = $(el).html();
    if (content && content.includes('window.gameData')) {
      target = content;
      return false; // break
    }
  });
  if (!target) return null;
  let jsonStr = target.replace('window.gameData = ', '').trim();
  if (jsonStr.endsWith(';')) jsonStr = jsonStr.slice(0, -1);
  try { return JSON.parse(jsonStr); } catch { return null; }
}

export async function webSolver() {
  const res = await fetch('https://www.nytimes.com/puzzles/spelling-bee');
  if (!res.ok) throw new Error('Failed to fetch NYT page: ' + res.status);
  const html = await res.text();
  const data = extractGameData(html);
  if (!data) return {};
  const answers = [...data.today.answers].sort((a,b)=>a.length - b.length);
  const grouped = {};
  for (const ans of answers) {
    const len = String(ans.length);
    if (!grouped[len]) grouped[len] = [];
    grouped[len].push(ans);
  }
  return grouped;
}

export async function webSolverLetters() {
  const res = await fetch('https://www.nytimes.com/puzzles/spelling-bee');
  if (!res.ok) throw new Error('Failed to fetch NYT page: ' + res.status);
  const html = await res.text();
  const data = extractGameData(html);
  if (!data) return {};
  const today = data.today || {};
  const answers = [...today.answers].sort((a,b)=>a.length - b.length);
  const grouped = {};
  for (const ans of answers) {
    const len = String(ans.length);
    if (!grouped[len]) grouped[len] = [];
    grouped[len].push(ans);
  }
  return { center: today.centerLetter, outer: today.outerLetters, answers: grouped };
}
