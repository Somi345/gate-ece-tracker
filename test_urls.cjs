const urls = [
  "https://gateoverflow.in/tag/gate-ec",
  "https://gate.examside.com/electronics-and-communication-engineering",
  "https://testbook.com/gate-ec/test-series"
];

async function check() {
  for (const url of urls) {
    try {
      const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" }, method: "HEAD" });
      console.log(`[${res.status}] ${url}`);
      if (res.status === 403 || res.status === 405) {
        const getRes = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" } });
        console.log(`[GET ${getRes.status}] ${url}`);
      }
    } catch (e) {
      console.log(`[FAIL] ${url} : ${e.message}`);
    }
  }
}
check();
