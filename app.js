const http=require('http');

const server=http.createServer((req,res)=>{
    console.log("Server is created");
    if(req.url=="/"){
        res.end("Hello World")
    }else if(req.url=="/pizza"){
        res.end("This is your pizza")
    }else if(req.url=="/home"){
        res.end("Welcome home")
    }else if(req.url=="/about"){
        res.end("Welcome to about page")
    }else if (req.url=="/node"){
        res.end("Welcome to my Nodejs project")
    }else{
        res.end("Page Not Found")
    }
})

let port=3000;
server.listen(port,()=>{
    console.log("server is running")
});