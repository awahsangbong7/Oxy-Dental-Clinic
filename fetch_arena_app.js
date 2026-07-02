import https from 'https';
const options = {
  hostname: 'arena.ai',
  port: 443,
  path: '/code/019dba32-2af0-7fe0-b286-e4e95b44ebdd',
  method: 'GET',
  headers: {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Safari/537.36'
  }
};
const req = https.request(options, res => {
  let d = '';
  res.on('data', c => { d+=c; });
  res.on('end', () => { console.log(d); });
});
req.end();
