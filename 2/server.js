const http = require("http")
const fs = require("fs")
const querystring = require("querystring")

const users = JSON.parse(fs.readFileSync('users.json'))

const server = http.createServer((req,res)=>{

    if(req.method === "GET"){
        res.writeHead(200,{'content-type':"text/html"})
        res.end(
            `
            <form method="POST">
            Username:<input type="text" name="username"><br>
            Password:<input type="password" name="password"><br>
            <button type="submit">Login</button>
            </form>
            `
        )
    }
    else if(req.method === "POST"){
        let body =''

        req.on('data',chunck => body+= chunck)

        req.on('end',()=>{

            const data = querystring.parse(body)

            const valid = users.find( u=>
                u.username === data.username &&
                u.password === data.password
            )

            if(valid){
                res.end("Login Succesful")
            }else{
                res.end("Invalid Credentials")
            }
        })
    }
}).listen(3000,()=>{
    console.log("Server is Up!")
})