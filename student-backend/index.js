const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "student_manager",
});

db.connect((err) => {
  if (err) {
    console.log(err);
    return;
  }
  console.log("Database connected");
});

//Baca Data Mahasiswa
app.get("/students", (req, res) => {
  db.query("SELECT * FROM students", (err, data) => {
    if (err) return res.status(500).json(err);
    res.json(data);
  });
});

//Tambah Mahasiswa
app.post("/students", (req, res) => {
  const { name, nim, major, semester } = req.body;

  const sql = "INSERT INTO students (name, nim, major, semester) VALUES (?, ?, ?, ?)";
  db.query(sql, [name, nim, major, semester], (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }
    res.json({ message: "Student added", id: result.insertId });
  });
});

//Ubah Mahasiswa
app.put("/students/:id", (req, res) => {
  const { name, nim, major, semester } = req.body;
  const { id } = req.params;

  const sql = "UPDATE students SET name=?, nim=?, major=?, semester=? WHERE id=?";
  db.query(sql, [name, nim, major, semester, id], (err) => {
    if (err) {
      return res.status(500).json(err);
    }
    res.json({ message: "Student updated" });
  });
});

//Hapus Mahasiswa
app.delete("/students/:id", (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM students WHERE id=?";
  db.query(sql, [id], (err) => {
    if (err) {
      return res.status(500).json(err);
    }
    res.json({ message: "Student deleted" });
  });
});

app.listen(5000, () => {
  console.log("API running on port 5000");
});
