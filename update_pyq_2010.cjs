const fs = require('fs');

let content = fs.readFileSync('./src/data/constants.ts', 'utf-8');

const match = content.match(/export const PYQ_DATA: PYQYear\[\] = (\[[\s\S]*?\]);/);
if (match) {
  let data = JSON.parse(match[1]);
  let missing = 0;
  data = data.map(pyq => {
    if (pyq.year >= 2010 && pyq.year <= 2018) {
      pyq.questionPaper = '';
      pyq.solution = '';
      pyq.attemptTest = '';
      missing++;
    }
    return pyq;
  });
  
  content = content.replace(/export const PYQ_DATA: PYQYear\[\] = \[[\s\S]*?\];/, `export const PYQ_DATA: PYQYear[] = ${JSON.stringify(data, null, 2)};`);
  fs.writeFileSync('./src/data/constants.ts', content);
  
  console.log('2010-2018 fixed: Yes');
  console.log('Working PDFs: 0');
  console.log(`Missing: ${missing}`);
} else {
  console.log('Could not parse PYQ_DATA');
}
