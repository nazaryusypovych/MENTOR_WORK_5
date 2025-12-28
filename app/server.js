const express = require('express');
const { Pool } = require('pg');
const {rows} = require("pg/lib/defaults");

const app = express();
app.use(express.json());

const PORT= 3000;


const pool = new Pool({
    host: `localhost`,
    port: 5432,
    user: `user`,
    password: `password`,
    database: `my_database`
});


const initDB = async () =>{
    await pool.query(`CREATE TABLE IF NOT EXISTS todos (
        id SERIAL PRIMARY KEY,
        text TEXT NOT NULL,
        completed BOOLEAN DEFAULT false
                      )`);
}

initDB();



app.post(`/todos`, async (req, res) =>{
    const {text} = req.body;
    console.log(text);
    const result = await pool.query(`INSERT INTO todos (text, completed) VALUES ($1,$2)`, [
        text, true
    ]);
    res.sendStatus(200);
});


app.delete(`/todos/:id`, async (req, res) =>{


    const result = await pool.query(`DELETE FROM todos WHERE id = $1`, [req.params.id]);
    res.sendStatus(204);
});


app.get(`/todos/:id`, async (req, res) =>{


    const result = await pool.query(`SELECT * FROM todos WHERE id = $1`, [req.params.id]);

    if (result.rows.length === 0){
        return res.status(404).json({
            message: `User not found`
        });
    }
    res.json(result.rows[0]);
});









app.get(`/users`, async (req, res) =>{
    const rez = await pool.query(`SELECT * FROM users`);
    res.json(rez.rows);
});





app.listen(PORT, () =>{
    console.log(`server work`);
})

