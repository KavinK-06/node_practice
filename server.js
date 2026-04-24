const http =require("http");
const fs=require("fs");
const server=http.createServer((req,res)=>
{
    if(req.url==="/"){

        res.write("This is Homepage")
        res.end()
        return
    }
   if(req.url==="/about"){
        res.write("This is About page")
        res.end()
        return
    }
fs.readFile("./fun.html","utf8",(err,data)=>{
    if(err){
        console.log(err)
    }
    res.writeHead(404, { "Content-Type": "text/html" })
    res.end(data)
    
    
})
   

}

)
server.listen(3000)