const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('Running chunk scripts...');
execSync('node ./scripts/buildChunk1.cjs');
execSync('node ./scripts/buildChunk2.cjs');
execSync('node ./scripts/buildChunk3.cjs');
execSync('node ./scripts/buildChunk4.cjs');
execSync('node ./scripts/buildChunk5.cjs');

const c1 = fs.readFileSync('/tmp/chunk1.csv', 'utf8');
const c2 = fs.readFileSync('/tmp/chunk2.csv', 'utf8');
const c3 = fs.readFileSync('/tmp/chunk3.csv', 'utf8');
const c4 = fs.readFileSync('/tmp/chunk4.csv', 'utf8');
const c5 = fs.readFileSync('/tmp/chunk5.csv', 'utf8');

const fullCsv = [c1.trim(), c2.trim(), c3.trim(), c4.trim(), c5.trim()].join('\n');

// Write the complete raw CSV into src/data/rawCsvData.ts
const rawCsvFileContent = `import Papa from 'papaparse';
import { Transaction } from '../types';

export const INITIAL_CSV_RAW = ${JSON.stringify(fullCsv)};

export function parseCsvToTransactions(csvString: string): Transaction[] {
  const result = Papa.parse(csvString, {
    header: true,
    skipEmptyLines: true,
    dynamicTyping: false,
  });

  return (result.data as any[])
    .filter((row) => row['תאריך'] && row['סכום'])
    .map((row, index) => {
      const rawAmount = String(row['סכום'] || '0').replace(/,/g, '').trim();
      const amount = parseFloat(rawAmount) || 0;
      const budgetMonth = (row['חודש תקציבי'] || row['תאריך']?.substring(0, 7) || '').trim();

      return {
        id: \`tx-\${index + 1}\`,
        date: String(row['תאריך'] || '').trim(),
        budgetMonth,
        sourceFile: String(row['קובץ מקור'] || '').trim(),
        sourceLine: parseInt(row['שורת מקור'] || '0', 10) || index + 1,
        sourceType: String(row['סוג מקור'] || '').trim(),
        accountOwner: String(row['בעל חשבון'] || '').trim(),
        last4Digits: String(row['4 ספרות'] || '').trim(),
        merchant: String(row['בית עסק'] || '').trim(),
        description: String(row['תיאור'] || '').trim(),
        amount,
        direction: (row['כיוון'] === 'זיכוי' ? 'זיכוי' : 'חיוב') as 'חיוב' | 'זיכוי',
        category: String(row['קטגוריה'] || 'אחר').trim(),
        subCategory: String(row['תת-קטגוריה'] || 'שונות/כללי').trim(),
        isFixed: row['קבוע'] === 'כן',
        dedupStatus: String(row['סטטוס דדופ'] || 'direct_bank_line').trim(),
        confidence: String(row['רמת ודאות'] || 'גבוהה').trim(),
      };
    });
}
`;

fs.writeFileSync(path.join(__dirname, '../src/data/rawCsvData.ts'), rawCsvFileContent, 'utf8');
console.log('Successfully generated src/data/rawCsvData.ts');

// Also analyze months and expenses to print verification stats
const lines = fullCsv.split('\n');
console.log(`Total CSV lines: ${lines.length}`);
const months = {};
for (let i = 1; i < lines.length; i++) {
  const parts = lines[i].split(',');
  const m = parts[1];
  const dir = parts[10];
  if (!m) continue;
  if (!months[m]) months[m] = { expense: 0, income: 0, count: 0 };
  months[m].count++;
  const amt = parseFloat(parts[9]?.replace(/[" ,]/g, '')) || 0;
  if (dir === 'זיכוי') {
    months[m].income += amt;
  } else {
    months[m].expense += amt;
  }
}
console.log('Summary by month:', JSON.stringify(months, null, 2));
