const http = require("http");

const server = http.createServer((req,res)=>{
    if(req.url === "/"){
        res.end("Welcome to our Home Page..");
    }else if(req.url === "/about"){
        res.end("Here is our short history..");
    }else{
        res.end(`
            <h1>OOPS!!</h1>
            <p>We can't find that page..</p>
            <a href="/">Back Home</a>
        `);
    }

});

server.listen(5000);

