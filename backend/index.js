const express = require('express')

const app =  express()
const PORT = process.env.PORT || 3000

app.get("/welcome",(req,res)=>{
    res.send("Welcome to Git Practice")
})
app.get("/health",(req,res)=>{
    res.json({"Status":"ok"})
})
app.get("/status",(req,res)=>{
    res.send("<H1>This is Html Page</H1>")
})

app.listen(PORT,()=>{
    console.log(`Server is running on ${PORT}`)
})