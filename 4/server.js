const http = require("http")
const url = require("url")

const server = http.createServer((req,res)=>{

    const q = url.parse(req.url,true).query

    res.writeHead(200,{'content-type':'text/html'})

    res.end(`Hello ${q.name}, your age is ${q.age}`)
}).listen(3000,()=>{
    console.log("Server is up!")
})