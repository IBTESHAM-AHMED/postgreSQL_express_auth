import { Router } from "express";

import { userController } from "./user.controller";

const router = Router();

// /api/v1/users/ -REGISTER user
router.post("/", userController.createUser); //sends to controller 

//* GET all users
router.get("/",userController.getAllUsers );

export const userRoute = router;