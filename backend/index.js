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

app.get("/new",(req,res)=>{
    res.send("everything running")
})
app.get("/new2",(req,res)=>{
    res.send("everything running")
})
app.get("/new3",(req,res)=>{
    res.send("everything running3")
})
app.listen(PORT,()=>{
    console.log(`Server is running on ${PORT}`)
})