// CommonJS
// Module
const { createServer} = require( "http" )
const server = createServer((req,res)=>{
    res.writeHead(200,{"Content-Type":"text/html"})
    res.end("hello")
})
const port = 4_000
server.listen(port,"127.0.0.1", ()=>{
    console.log(`server running at :${port}`);
})
