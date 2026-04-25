import * as fs from 'fs';

export function getTestData(path: string) {
  return JSON.parse(fs.readFileSync(path, 'utf-8'));
}