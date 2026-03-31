const express  = require("express");

const app = express();

app.get('/', (req, res) => {
    res.send("hello from dashboard");
});

app.get('/test', (req, res) => {
    res.send(" hello from the test");
});
app.get('/best', (req, res) => {
    res.send(" hello from the best");
});

app.get('/hello', (req, res) => {
    res.send(" Hello from Hello page")
});
app.listen(7777, () => {
    console.log("Sever is successfully listening on port 7777 ...");    
});