const mockUrls = [
  "https://gateoverflow.in/exams/gate/ece",
  "https://www.goclasses.in/s/store",
  "https://gate2026.iitg.ac.in",
  "https://gateoverflow.in/tag/gate2024-ec"
];

async function checkUrls() {
  for (const url of mockUrls) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' }, method: 'HEAD' });
      console.log(`[${res.status}] ${url}`);
      if (res.status === 405 || res.status === 403) {
        const getRes = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
        console.log(`[GET ${getRes.status}] ${url}`);
      }
    } catch (e) {
      console.log(`[FAIL] ${url} : ${e.message}`);
    }
  }
}

checkUrls();
