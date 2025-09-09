const express=require("express");
const router=express.Router();
const User=require("../models/user.js");
const wrapAsync = require("../Utils/wrapAsync");
const passport=require("passport");
const { savedRedirecturl } = require("../middleware.js");

const userControllers=require("../controllers/user.js");

router.route("/signup")
.get(userControllers.renderSignupForm)
.post(wrapAsync(userControllers.signup));

router.route("/login")
.get(userControllers.renderLoginForm)
.post(
    savedRedirecturl,
    passport.authenticate("local",{
        failureRedirect:"/login",
        failureFlash:true,
    }),
    userControllers.login
);


router.get("/logout",userControllers.logout)

module.exports=router;