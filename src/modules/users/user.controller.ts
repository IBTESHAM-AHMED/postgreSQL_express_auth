import type { Request, Response } from "express";
import { pool } from "../../db";
import { userService } from './user.service';


//? CREATE user function
const createUser= async (req: Request, res: Response) => {
    try {
        //* route->userService
        const result = await userService.createUserIntoDB(req.body);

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

}
//? GET all users function
const getAllUsers= async (req: Request, res: Response) => {
    try {
        const result = await userService.getAllUsersFromDB();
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
}
export const userController={createUser,getAllUsers}