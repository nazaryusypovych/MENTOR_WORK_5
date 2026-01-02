const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');
//const {rows} = require("pg/lib/defaults");

const app = express();
app.use(express.json());
app.use(cors());

const PORT= 3000;


const pool = new Pool({
    host: `localhost`,
    port: 5432,
    user: `user`,
    password: `password`,
    database: `my_database`
});





// Функція initDB - створює таблицю todos (CREATE), якщо її не має (NOT EXISTS)
const initDB = async () =>{
    await pool.query(`CREATE TABLE IF NOT EXISTS todos (
        id SERIAL PRIMARY KEY,
        text TEXT NOT NULL,
        completed BOOLEAN DEFAULT false
                      )`);
}

initDB();






// POST - створення нового todo додати (INSERT) у таблицю поля text, completed
app.post(`/todos`, async (req, res) =>{
    const {text} = req.body;
    console.log(text);
    const result = await pool.query(`INSERT INTO todos (text, completed) VALUES ($1,$2)`, [
        text, false
    ]);
    res.sendStatus(200);
});



// DELETE - видалити todo (DELETE) за ID
app.delete(`/todos/:id`, async (req, res) =>{
    const result = await pool.query(`DELETE FROM todos WHERE id = $1 RETURNING *`, [req.params.id]);
    res.sendStatus(204);
});





// GET - відобразити усі todo (SELECT)
app.get(`/todos`, async (req, res) =>{
   const search = req.query.s || ``;
   const page = req.query.page || 1;
   const limit = req.query.limit || 2;
   const offset = (page - 1) * limit;

    const result = await pool.query(`
        SELECT *   
        FROM todos 
        WHERE text ILIKE $1
        ORDER BY id DESC
        LIMIT $2
        OFFSET $3
        `,

        [`%${search}%`, limit, offset]);
    res.json(result.rows);
});









// GET - відобразити todo (SELECT) за ID
app.get(`/todos/:id`, async (req, res) =>{


    const result = await pool.query(`SELECT * FROM todos WHERE id = $1`, [req.params.id]);


    if (result.rows.length === 0){
        return res.status(404).json({
            message: `Todos not found`
        });
    }
    res.json(result.rows[0]);
});




// PUT - оновити todo (SELECT) за ID
app.put(`/todos/:id`, async (req, res) =>{
    const {id} = req.params;
    const {text, completed} = req.body;
    const result = await pool.query(`UPDATE todos SET "text" = $1, "completed" = $2 WHERE "id" = $3 RETURNING *;`, [text, completed, id]);


    res.json(result.rows[0]);


});















app.listen(PORT, () =>{
    console.log(`server work`);
})

