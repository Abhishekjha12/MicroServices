const express = require('express')
const app = express();
const morgan = require('morgan')

app.use(morgan('dev'))

app.get('/',(req,res)=>{
    for(let i = 0; i < 1000000000; i++){

    }
    res.send('Hello world')
})

app.listen(3001,(req,res)=>{
    console.log('listening on port 3001')
})