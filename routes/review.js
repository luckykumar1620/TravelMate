const express=require("express");
const router=express.Router({mergeParams:true});
const wrapAsync=require("../Utils/wrapAsync.js");
const ExpressError = require("../Utils/ExpressError");
const Review=require("../models/review.js");
const Listing=require("../models/listing.js");
const {validateReview, isLogedIn,isReviewAuthorr}=require("../middleware.js");

const reviewControllers=require("../controllers/review");

//review post route
router.post("/",
    isLogedIn,
    validateReview,
    wrapAsync(reviewControllers.createReview));


//review delete route
router.delete("/:reviewId",
     isLogedIn,
     isReviewAuthorr,
     wrapAsync(reviewControllers.destroyReview));

module.exports=router;
