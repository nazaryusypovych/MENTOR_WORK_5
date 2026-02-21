
const pool = require(`../db/pool`)

class TodosController {
    //Виведення всіх Todo
    async getTodos (req, res) {
        const search = req.query.s || ``;
        const page = req.query.page || 1;
        const limit = req.query.limit || 3;
        const offset = (page - 1) * limit;

        const totalCount = await pool.query(`
            SELECT COUNT(*)   
            FROM todos 
            WHERE text ILIKE $1
        `, [`%${search}%`])

        const result = await pool.query(`
        SELECT *   
        FROM todos 
        WHERE text ILIKE $1
        ORDER BY id DESC
        LIMIT $2
        OFFSET $3
        `,

            [`%${search}%`, limit, offset]);
        // res.json(result.rows);
        res.json(
            {
                list: result.rows,
                meta:{
                    total: totalCount.rows[0].count,
                    perPage: limit,
                    page: page
                }
            }
        )
    }


    //Виведення одного Todo
    async getTodoById (req, res){
        const result = await pool.query(`
        SELECT *
        FROM todos
        WHERE id = $1
        `, [req.params.id]);


        if (result.rows.length === 0){
            return res.status(404).json({
                message: `Todos not found`
            });
        }
        res.json(result.rows[0]);
    }



    //Видалення одного Todo
    async deleteTodo (req, res) {
        const result = await pool.query(`
        DELETE 
        FROM todos 
        WHERE id = $1 RETURNING *
        `, [req.params.id]);
        res.sendStatus(204);
    }



    //Оновлення одного Todo
    async updateTodo (req, res){
        const {id} = req.params;
        const {completed} = req.body;
        const {text} = req.body;
        const result = await pool.query(`
        UPDATE todos
        SET "text" = $1, "completed" = $2 
        WHERE "id" = $3 RETURNING *
        `, [text, completed, id]);


        res.json(result.rows[0]);
    }



    async createTodo (req, res){
        const {text} = req.body;
        const result = await pool.query(`
        INSERT INTO todos (text) 
        VALUES ($1)
        `, [text]);
        res.sendStatus(200);
    }









}

module.exports = TodosController;