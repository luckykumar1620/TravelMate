const express=require("express");
const router=express.Router();
const wrapAsync=require("../Utils/wrapAsync.js");
const Listing=require("../models/listing.js");
const {isLogedIn,isOwner,validateListing}=require("../middleware.js");
const multer=require("multer");
const {storage}=require("../cloudConfig.js");
const upload=multer({storage})

const listingControllers=require("../controllers/listings.js");


router
.route("/")
.get(wrapAsync(listingControllers.index))//index route
.post(                      //create route
    isLogedIn,
    upload.single("listing[image]"),
    validateListing,
    wrapAsync(listingControllers.createlisting)
);

//new route
router.get("/new",isLogedIn,listingControllers.renderNewForm);


router.route("/:id")
.get(wrapAsync(listingControllers.showListing))//show route
.put(                                          //update route
    isLogedIn,
    isOwner,
    upload.single("listing[image]"),
    validateListing,
    wrapAsync(listingControllers.updateListing))
.delete(                              //delete route
    isLogedIn,
    isOwner,
    wrapAsync(listingControllers.destroyListing));    


//edit route
router.get("/:id/edit",
    isLogedIn,
    isOwner,
    wrapAsync(listingControllers.renderEditForm));


module.exports=router;