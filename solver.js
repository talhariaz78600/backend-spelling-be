import fs from 'fs';

// Load dictionary once
let DICTIONARY = null;
export function loadDictionary(path = '../NYT-Spelling-Bee-Solver/words_alpha.txt') {
  if (DICTIONARY) return DICTIONARY;
  const raw = fs.readFileSync(new URL(path, import.meta.url), 'utf-8');
  DICTIONARY = new Set(raw.split(/\r?\n/).filter(Boolean));
  return DICTIONARY;
}

// Recursive brute force generation similar to Python version
function brute(current, maxLen, charset, results) {
  if (current.length === maxLen) return;
  for (const ch of charset) {
    const next = current + ch;
    results.push(next);
    brute(next, maxLen, charset, results);
  }
}

export function solver(middleLetter, otherLetters, dictPath) {
  middleLetter = String(middleLetter).toLowerCase();
  otherLetters = String(otherLetters).toLowerCase();
  const outsideArr = otherLetters.split('');
  const allLetters = [...outsideArr, middleLetter];
  const results = [];
  brute('', allLetters.length + 1, allLetters.join(''), results);
  const dict = loadDictionary(dictPath);
  const wordsSorted = {};
  for (const w of results) {
    if (!wordsSorted[w.length]) wordsSorted[w.length] = [];
    wordsSorted[w.length].push(w);
  }
  return formatted(wordsSorted, middleLetter, dict);
}

export function solverRaw(middleLetter, otherLetters, dictPath) {
  const grouped = solver(middleLetter, otherLetters, dictPath);
  return Object.values(grouped).flat();
}

function formatted(wordDict, middleLetter, dictionary) {
  const final = {};
  const lengths = Object.keys(wordDict).map(Number).sort((a,b)=>a-b);
  const largest = lengths[lengths.length - 1] || 0;
  for (let len = 4; len <= largest; len++) {
    final[String(len)] = [];
    if (wordDict[len]) {
      for (const word of wordDict[len]) {
        if (dictionary.has(word) && word.includes(middleLetter)) {
          if (!final[String(len)].includes(word)) final[String(len)].push(word);
        }
      }
    }
  }
  return final;
}
