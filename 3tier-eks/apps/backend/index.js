const express = require("express");
const mysql = require("mysql2");
const app = express();

const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
});

app.get("/api", (req, res) => {
  db.query("SELECT 'Hello from MySQL!' as msg", (err, result) => {
    if (err) return res.status(500).send(err);
    res.send(result[0].msg);
  });
});

app.listen(3000, () => console.log("Backend running on port 3000"));
