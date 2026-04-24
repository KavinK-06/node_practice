const {readFileSync,writeFileSync}=require("fs")

const first=readFileSync('./contentFolder/first.txt','utf-8') 
const second=readFileSync('./contentFolder/second.txt','utf-8')
writeFileSync('./contentFolder/result.txt', "i am appending this text to the file",{flag:'a'})

