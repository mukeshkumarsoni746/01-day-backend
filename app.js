const express = require("express")
const app = express()

app.get('/', (req, res) => {
    res.send("Hello World")
})

app.get('/about', function(req, res){
    console.log("this is a about page")
}) 

app.get('/home', (req, res) => {
    console.log("this is a about a home page")
})

app.listen(8000)































































































