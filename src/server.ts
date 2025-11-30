import express from "express";
import dotenv from "dotenv";
import path from "path";
import { Pool } from "pg";

dotenv.config({ path: path.join(process.cwd(),".env")})

const app = express();
const Port = process.env.PORT || 3000;
// const Port = 5000;

//parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//db

const pool = new Pool({
  connectionString: `${process.env.CONNECTION_STR}`,
});

const initDB = async () => {
  await pool.query(`
        CREATE TABLE IF NOT EXISTS users(
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(150) UNIQUE NOT NULL,
        age INT,
        phone VARCHAR(15),
        address TEXT,
        created_at TIMESTAMP DEFAULT NOW(),
        uped_at TIMESTAMP DEFAULT NOW()
        )
        `);

  await pool.query(`
        CREATE TABLE IF NOT EXISTS todos(
        id SERIAL PRIMARY KEY,
        user_id INT REFERENCES users(id) ON DELETE CASCADE,
        title VARCHAR(200) NOT NULL,
        description TEXT,
        completed BOOLEAN DEFAULT false,
        due_date DATE, 
        created_at TIMESTAMP DEFAULT NOW(),
        uped_at TIMESTAMP DEFAULT NOW()
            )`);
};

initDB();

app.get("/", (req, res) => {
  res.send("Hello shahariar ! How are you?");
});

app.post("/", (req, res) => {
  console.log(req.body);
  res.status(200).json({
    success: true,
    message: "posted successfully",
  });
});

app.listen(Port, () => {
  console.log(`server running on port ${Port}`);
});
