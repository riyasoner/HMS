const express = require("express")
const { user_registration } = require("../../controllers/user_controller/registration.controller")
const { uploads } = require("../../middlewares/multer")
const { login } = require("../../controllers/user_controller/login.controller")
const {  forget_password, reset_password } = require("../../controllers/user_controller/forgetPassword.controller")
const { refresh_token } = require("../../controllers/user_controller/refresh_token")
const change_password = require("../../controllers/user_controller/changePassword")
const authenticate = require("../../middlewares/authenticate")
const { getUserById } = require("../../controllers/user_controller/getUserById")
const { updateUserProfile } = require("../../controllers/user_controller/updateProfile")

const router = express.Router();

router.post("/registration",uploads.single("profileImage"),user_registration)
router.post("/login" , login)
router.post("/refresh_token",refresh_token)
router.post("/forget_password" , forget_password)
router.post("/reset_password" , reset_password)
router.patch("/change_password" ,authenticate, change_password)
router.get("/getUserById/:id",authenticate,getUserById)
router.patch("/updateUserProfile",uploads.single("profileImage"),authenticate,updateUserProfile)
module.exports = router