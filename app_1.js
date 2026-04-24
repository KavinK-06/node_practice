const os =require("os")
const userinfo= os.userInfo()
const totalmem=os.totalmem()/1024/1024/1024
const freMem=os.freemem()
console.log(freMem)
console.log(totalmem)