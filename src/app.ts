import express, { type Application, type Request, type Response } from "express"
import { pool } from "./db";
import { userRoute } from "./modules/users/user.route";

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


//* Register user ->route
app.use("/api/v1/users", userRoute)
// app.use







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