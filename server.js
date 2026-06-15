const express = require("express");
const sqlite3 = require("sqlite3").verbose();

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("public"));

const db = new sqlite3.Database("database.db");

db.run(`
CREATE TABLE IF NOT EXISTS tasks(
id INTEGER PRIMARY KEY AUTOINCREMENT,
title TEXT,
status TEXT
)
`);

app.get("/tasks", (req,res)=>{
    db.all("SELECT * FROM tasks",(err,rows)=>{
        res.json(rows);
    });
});

app.post("/tasks",(req,res)=>{
    const {title,status} = req.body;

    db.run(
        "INSERT INTO tasks(title,status) VALUES(?,?)",
        [title,status],
        function(err){
            res.json({id:this.lastID});
        }
    );
});

app.listen(PORT,()=>{
    console.log(`Server running on ${PORT}`);
});