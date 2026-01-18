const express = require('express')
const app = express();
const morgan = require('morgan');
const cluster = require('cluster')
const os = require('os')

app.use(morgan('dev'))

app.get('/',(req,res)=>{
    for(let i = 0; i < 1000000000; i++){

    }
    res.send('Hello world')
})

// Check if the current process is the master
if (cluster.isMaster) {
    const numCPUs = os.cpus().length; // Get the number of CPU cores

    // Fork workers
    for (let i = 0; i < numCPUs; i++) {
        cluster.fork();
    }

    cluster.on('exit', (worker, code, signal) => {
        console.log(`Worker ${worker.process.pid} died`);
    });
} else {
    // Workers can share any TCP connection
    app.listen(3002, () => {
        console.log(`Stress Service is running on 3002 server (Worker: ${process.pid})`);
    });
}