const autocannon = require('autocannon');

const urls = ['http://localhost:3000', 'http://localhost:3000/stressTest'];

async function runTests() {
  for (const url of urls) {
    const result = await autocannon({
      url: url,
      duration: 30
    });
    console.log(`${url} - Total Requests: ${result.requests.total}, Duration: ${result.duration}s`);
  }
}

runTests().catch(err => console.error(err));
