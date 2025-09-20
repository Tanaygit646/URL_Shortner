const express = require("express");
const urlRouter = require("./routes/url")
const {connectMongodb}=require("./connect")
const app = express()

const PORT = 8001;

connectMongodb("mongodb://127.0.0.1:27017/short-url")
.then(()=>console.log("Mongodb connected"));

app.use("/url",urlRouter);

app.listen(PORT,()=> console.log(`Server started at ${PORT}`))