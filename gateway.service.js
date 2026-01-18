const express = require('express');
const app = express();
const proxy = require('express-http-proxy');

app.use('/stressTest',proxy('http://localhost:3002'));
app.use('/',proxy('https://hl5xbth3-3001.inc1.devtunnels.ms'));

app.listen(3000,()=>{
    console.log('Gateway Service is running on http://localhost:3000')
})