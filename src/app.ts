import express, { type Application, type Request, type Response } from "express"
import { pool } from "./db";


const app: Application = express()

app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({ extended: true }));






app.get('/', (req: Request, res: Response) => {
    // res.send('This is Root Route!')
    res.status(200).json({
        success: true,
        message: "this is root route ",
        author: "Ibtesham"
    })
})

app.post("/api/v1/users", async (req: Request, res: Response) => {
    try {
        // console.log(req.body);
        const { name, email, password, age } = req.body;
        // console.log(password);
        const result = await pool.query(`
    INSERT INTO users(name, email, password, age)
    VALUES ($1,$2,$3,$4)
    RETURNING *
    `,
            [name, email, password, age]
        );
        // console.log(result);

        res.status(201).json({
            success: true,
            message: "User Created!! ",
            data: result.rows[0],
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error?.message,
            error: error,
        });
    }

});

app.get("/api/v1/users", async (req: Request, res: Response) => {
    try {
        const result = await pool.query(`
    SELECT * FROM users
    `);
        res.status(200).json({
            success: true,
            message: "Users retrieved successfully!!",
            data: result.rows
        })
        console.log(result);
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error?.message,
            error: error,
        });
    }
});
app.get("/api/v1/users/:id", async (req: Request, res: Response) => {
    try {
        const { id } = req.params; // get id from URL

        const result = await pool.query(`SELECT * FROM users WHERE id=$1;`, //$1 = blank slot
            [id] //the value for the slot
        );

        // console.log(result);
        if (result.rows.length === 0) {
            throw new Error("User not found!");   // jumps straight to catch
        }
        res.status(200).json({
            success: true,
            message: "user retrieved successfully!",
            data: result.rows[0],
        })

    } catch (error: any) {

        res.status(500).json({
            success: false,
            message: error?.message,
            error: error,
        });
    }

})

app.put("/api/v1/users/:id", async (req: Request, res: Response) => {

    try {
        const { id } = req.params;
        const { name, password, age, is_Active } = req.body;
        const result = await pool.query(`
      UPDATE users
      SET
      name=COALESCE($1,name),
      password=COALESCE($2,password),
      age=COALESCE($3,age),
      is_Active=COALESCE($4,is_Active),
      updated_at=NOW()
      WHERE id=$5 RETURNING *
      `,
            [name ?? null, password ?? null, age ?? null, is_Active ?? null, id],
        );

        console.log(result);
        res.status(200).json({
            success: true,
            message: "User Updated successfully!",
            data: result.rows[0],
        })
    } catch (error: any) {

        res.status(500).json({
            success: false,
            message: error?.message,
            error: error,
        });
    }

});

app.delete("/api/v1/users/:id", async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const result = await pool.query(`
    DELETE FROM users WHERE id=$1
    
    `, [id]);

        // console.log(result); //? shows  rowCount: 0, meaning deleted nothing
        if (result.rowCount === 0) {
            res.status(404).json(
                {
                    success: false,
                    message: "User not Found"
                });
        }

        res.status(200).json({
            success: true,
            message: "User Deleted successfully!",
            // data: result.rows[0], no need cz deleted
        });
    } catch (error: any) {
        res.status(500).json(
            {
                success: false,
                message: error?.message,
                error: error,
            });
    }

})

export default app;