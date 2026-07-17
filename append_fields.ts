import * as fs from 'fs';

const output = JSON.parse(fs.readFileSync('output.json', 'utf-8'));
let content = fs.readFileSync('./src/data/editableContent.ts', 'utf-8');

// Find the end of the array
const endIndex = content.lastIndexOf('];');

if (endIndex !== -1) {
  const newFieldsStr = output.map((f: any) => `  ${JSON.stringify(f, null, 2).replace(/\n/g, '\n  ')}`).join(',\n');
  content = content.slice(0, endIndex) + ',\n  // Service Pages\n' + newFieldsStr + '\n];\n';
  fs.writeFileSync('./src/data/editableContent.ts', content);
  console.log('Appended successfully');
} else {
  console.log('Could not find end of array');
}
