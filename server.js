// console.log("bchd")
// const { createServer } = require('node:http');
// const hostname = '127.0.0.1';
// const port = 3000;
// const server = createServer((req, res) => {
//   if(req.method=='GET' && req.url=='/testing')
//   res.writeHead('400',{"contentype":"application?JSON"});
// res.end(JSON.stringify(message,"your api isworking"));
// });
// server.listen(port, hostname, () => {
//   console.log(`Server running at http://${hostname}:${port}/`);
// });

app.get('/login', (req, res) => {
  res.send('Hello World!')
})
app.get('/api/user/:id', (req, res) =>{
    const userId = req.params.id || 23;
    res.json({
        id:userId,
        name:'amna'
    })
const express = require('express')
// import bodyParser from "body-Parser" 
// import cors from "cors"
const bodyParser=require("body-parser")
const cors=require("cors")
const app = express()
const port = 3000
app.use(cors())
app.use(bodyParser.json())
app.post('/studentform', (req, res) => {
  const name= req.body;
  return res.status(201).json({
      
       message: 'user registered',
       newuser: name
    })
  }

);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
});
