import { useState } from 'react';

const DEFAULT_ROWS = [
  'E',
  'FP',
  'TOZ',
  'LPED',
  'PECFD',
  'EDFCZP',
  'FELOPZD',
  'DEFPOTEC',
  'LEFODPCT',
  'FDPLTCEO',
  'PEZOLCFTD'
];

const SNELLEN_LETTERS = 'CDEFHLPOTZ';

function generateRandomRow(length: number): string {
  let out = '';
  for (let i = 0; i < length; i++) {
    out += SNELLEN_LETTERS[Math.floor(Math.random() * SNELLEN_LETTERS.length)];
  }
  return out;
}

export function useSnellen() {
  const [rows, setRows] = useState<string[]>(DEFAULT_ROWS);
  const [activeEye, setActiveEye] = useState<'left' | 'right'>('left');
  const [leftResult, setLeftResult] = useState<number | null>(null);
  const [rightResult, setRightResult] = useState<number | null>(null);

  const shuffleRows = () => {
    setRows(DEFAULT_ROWS.map((r) => generateRandomRow(r.length)));
  };

  const markRow = (rowNum: number) => {
    if (activeEye === 'left') {
      setLeftResult(rowNum);
    } else {
      setRightResult(rowNum);
    }
  };

  return {
    rows,
    activeEye,
    setActiveEye,
    leftResult,
    rightResult,
    shuffleRows,
    markRow
  };
}
