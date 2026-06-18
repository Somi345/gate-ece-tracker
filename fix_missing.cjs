const fs = require('fs'); 
const ytSearch = require('youtube-search-api'); 

async function run() { 
  let content = fs.readFileSync('./src/data/constants.ts', 'utf-8'); 
  const missing = ['MOSFET', 'BER', 'ASK', 'FSK', 'PSK', 'QAM']; 
  for (const m of missing) { 
    const r = await ytSearch.GetListByKeyword('GATE ECE ' + m + ' lecture', false, 1); 
    if (r && r.items && r.items.length) { 
      const url = 'https://www.youtube.com/watch?v=' + r.items[0].id; 
      content = content.replace(
        new RegExp('topic: "' + m + '",\\s*lecture: ""'), 
        'topic: "' + m + '",\\n          lecture: "' + url + '"'
      ); 
      console.log('Fixed ' + m + ' -> ' + url); 
    } 
  } 
  fs.writeFileSync('./src/data/constants.ts', content, 'utf-8'); 
} 

run();
