// Roasts AI code generation outpacing human review.
import * as fs from 'fs';
import * as path from 'path';

const line = "Our AI writes code faster than I can read it, which is convenient, because now nobody can.";

if (line.length < 1 || line.length > 160 || line.trim() === '') {
  throw new Error(`Line length ${line.length} is out of bounds or line is only whitespace.`);
}

const outputDir = '/output';
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

const outputPath = path.join(outputDir, 'entry.txt');
fs.writeFileSync(outputPath, line, 'utf8');

console.log(`Successfully wrote entry.txt (${line.length} chars) to ${outputPath}`);
