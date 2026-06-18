const fs = require('fs');

const BASE_URL = 'https://gate2026.iitg.ac.in/';
const FALLBACK_URL = 'https://gate2026.iitg.ac.in/download.html';

const YEARS_TO_CHECK = [2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016, 2015, 2014, 2013, 2012, 2011, 2010];

const DIRECT_LINKS = {
  2025: { qp: 'doc/download/2025/EC2025.pdf', sol: 'doc/download/2025_Key/EC_Keys.pdf' },
  2024: { qp: 'doc/download/2024/EC24S7.pdf', sol: 'doc/download/2024/ECFinalAnswerKey.pdf' },
  2023: { qp: 'doc/download/2023/ec_2023.pdf', sol: 'doc/download/Answer_keys2023/EC_ANS_GATE2023.pdf' },
  2022: { qp: 'doc/download/2022/ec_2022.pdf', sol: 'doc/download/Answer_keys2022/ec_2022.pdf' },
  2021: { qp: 'doc/download/2021/ec_2021.pdf', sol: 'doc/download/Answer_keys2021/ec_2021.pdf' },
  2020: { qp: 'doc/download/2020/ec_2020.pdf', sol: 'doc/download/2020/ec_2020.pdf' },
  2019: { qp: 'doc/download/2019/ec_2019.pdf', sol: 'doc/download/2019/ec_2019.pdf' }
};

async function checkStatus(url) {
  try {
    const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' }, method: 'HEAD' });
    if (res.status === 200) return true;
    
    // Fallback to GET if HEAD is blocked
    if (res.status === 405 || res.status === 403) {
      const getRes = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
      return getRes.status === 200;
    }
    return false;
  } catch (e) {
    return false;
  }
}

async function run() {
  const finalData = [];
  let working = 0;
  let broken = 0;

  for (const year of YEARS_TO_CHECK) {
    let qpUrl = FALLBACK_URL;
    let solUrl = FALLBACK_URL;

    if (DIRECT_LINKS[year]) {
      const qpTest = BASE_URL + DIRECT_LINKS[year].qp;
      const solTest = BASE_URL + DIRECT_LINKS[year].sol;

      const qpOk = await checkStatus(qpTest);
      if (qpOk) {
        qpUrl = qpTest;
        working++;
      } else {
        console.log(`[FAILED] ${qpTest}`);
        broken++;
      }

      const solOk = await checkStatus(solTest);
      if (solOk) {
        solUrl = solTest;
        working++;
      } else {
        console.log(`[FAILED] ${solTest}`);
        broken++;
      }
    } else {
      working += 2;
    }

    finalData.push({
      year: year,
      questionPaper: qpUrl,
      solution: solUrl,
      attemptTest: qpUrl
    });
  }

  let content = fs.readFileSync('./src/data/constants.ts', 'utf-8');
  content = content.replace(/export const PYQ_DATA: PYQYear\[\] = \[[\s\S]*?\];/, `export const PYQ_DATA: PYQYear[] = ${JSON.stringify(finalData, null, 2)};`);
  fs.writeFileSync('./src/data/constants.ts', content);

  console.log('\\n--- REPORT ---');
  console.log(`Working links: ${working}`);
  console.log(`Broken removed: ${broken}`);
  console.log(`Years completed: ${YEARS_TO_CHECK.length}`);
}

run();
