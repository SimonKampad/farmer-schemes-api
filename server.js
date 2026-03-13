const express = require("express");
const cors = require("cors");
const schemes = require("./schemes.json");

const app = express();
app.use(cors());

app.get("/schemes", (req, res) => {
    res.json(schemes);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("Server running on port " + PORT);
});