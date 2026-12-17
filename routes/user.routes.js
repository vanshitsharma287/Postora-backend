const express = require("express");
const router = express.Router();

const userController = require("../controller/user.controller");
const {validateData} = require("../middleware/validateData");

const { createUserDto } = require("../dto/user.dto");


router.post("/users", validateData(createUserDto), userController.create);




module.exports = router;