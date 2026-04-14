const express = require("express");
const mysql = require("mysql2");

const app = express();
app.use(express.json());




app.post("/users", (req, res) => {
    const { name, email, password } = req.body;

    db.query(
        "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
        [name, email, password],
        (err, result) => {
            if (err) return res.send(err);
            res.send("User created");
        }
    );
});

app.post("/posts", (req, res) => {
    const { user_id, title, content } = req.body;

    db.query(
        "INSERT INTO posts (user_id, title, content) VALUES (?, ?, ?)",
        [user_id, title, content],
        (err, result) => {
            if (err) return res.send(err);
            res.send("Post created");
        }
    );
});


app.get("/posts", (req, res) => {
    db.query("SELECT * FROM posts", (err, result) => {
        if (err) return res.send(err);
        res.json(result);
    });
});


app.get("/posts/user/:id", (req, res) => {
    db.query(
        "SELECT * FROM posts WHERE user_id = ?",
        [req.params.id],
        (err, result) => {
            if (err) return res.send(err);
            res.json(result);
        }
    );
});


app.listen(5000,()=>{
    console.log("app is running  in http://localhost:5000");
}); 
