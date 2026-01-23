class TodosController {

    async getTodos (req, res) {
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
    }




}

module.exports = TodosController;