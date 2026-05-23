const { readFile , writeFile } = require("fs");
console.log("Start...");
readFile("./content/first.txt","utf8",(err,res)=>{
    if(err){
        console.log("Error : ",err);
        return;
    }
    // console.log("Result : ",res);
    const first = res;
    readFile("./content/second.txt","utf8",(err,res)=>{
        if(err){
            console.log("Error : ",err);
            return;
        }
        const second = res;
        writeFile("./content/result-async.txt",`Result : ${first}, ${second}`,(err,res)=>{
            if(err){
                console.log(err);
                return;
            }
            console.log("Result : ",res);
            console.log("Done with this task!");
        })
    });
});
console.log("Starting the next one."); 