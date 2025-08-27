//console.log("this is my first program")
//const data=require("fs")
//data.writeFileSync("abc.txt","hello how are you!!")
//const readData=data.readFileSync("abc.txt","utf-8")
//console.log(readData)

//const data1=require("os")
//console.log(data1.platform())

//const data=require("chalk")
//console.log(data.blue("this is my first module"))
//console.log(data.bgGray("hello"))


const data=require("fs")
data.writeFileSync("hello.txt","hello node.js!!")
const readData=data.readFileSync("hello.txt","utf-8")
console.log(readData)
data.appendFileSync("hello.txt", "practice makes perfect")