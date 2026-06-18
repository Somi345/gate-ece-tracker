const fs = require('fs');
const ytSearch = require('youtube-search-api');

async function run() {
  const years = Array.from({ length: 2026 - 2010 + 1 }, (_, i) => 2026 - i);
  const pyqData = [];

  for (const year of years) {
    console.log(`Processing PYQ ${year}...`);
    let solUrl = "https://www.youtube.com/results?search_query=GATE+ECE+" + year + "+paper+solution";
    
    try {
      const query = `GATE ECE ${year} Paper Solution`;
      const r = await ytSearch.GetListByKeyword(query, false, 5);
      const video = r.items && r.items.find(v => v.type === 'video' && v.id);
      if (video) {
        solUrl = `https://www.youtube.com/watch?v=${video.id}`;
        console.log(`  [SUCCESS] Solution: ${solUrl}`);
      } else {
        console.log(`  [MISSING] Solution for ${year}, using fallback search URL`);
      }
    } catch (e) {
      console.log(`  [ERROR] Solution for ${year}: ${e.message}`);
    }

    pyqData.push({
      year,
      questionPaper: "https://www.geeksforgeeks.org/gate-ece-previous-year-papers/",
      solution: solUrl,
      attemptTest: `https://gateoverflow.in/tag/gate${year}-ec`
    });

    // small delay
    await new Promise(res => setTimeout(res, 1000));
  }

  // Rewrite constants.ts to replace PYQ_YEARS with PYQ_DATA
  let content = fs.readFileSync('./src/data/constants.ts', 'utf-8');
  
  // Remove the old PYQ_YEARS line
  content = content.replace(/export const PYQ_YEARS = [^\n]+;\n?/, '');

  // Add the new interface and data
  const newDataStr = `\nexport interface PYQYear {
  year: number;
  questionPaper: string;
  solution: string;
  attemptTest: string;
}

export const PYQ_DATA: PYQYear[] = ${JSON.stringify(pyqData, null, 2)};
`;

  content += newDataStr;
  fs.writeFileSync('./src/data/constants.ts', content, 'utf-8');
  console.log("Done updating constants.ts with PYQ_DATA.");
}

run();
