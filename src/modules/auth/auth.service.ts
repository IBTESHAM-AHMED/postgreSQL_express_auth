import bcrypt from "bcryptjs";
import { pool } from "../../db";

const loginUserIntoDB = async (payload: {
    email: string;
    password: string
}) => {

    // TODO Check if the user exist
    const { email, password } = payload;
    const user = await pool.query(`
        SELECT * FROM users WHERE email=$1
        `,
        [email]
    )
    // console.log(user.rows[0]);  // shows user data 
    if (user.rowCount === 0) {
        throw new Error(" Invalid credentials")
    }
    // TODO Check if the password match
    const matchPassword = await bcrypt.compare(password, user.rows[0].password);
    if (!matchPassword) {
        throw new Error(" Invalid password")
    }
    // TODO: Check the user status
    if (!user.rows[0].is_active) {
        throw new Error("Access Denied !!!!")
    }
    // TODO Genarate JWT Token
    // const accessToken = 
}

export const authService = {
    loginUserIntoDB
}