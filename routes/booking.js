const express = require("express");
const router = express.Router({ mergeParams: true });
const Booking = require("../models/booking");
const Listing = require("../models/listing");
const { isLogedIn } = require("../middleware");

router.post("/", isLogedIn, async (req, res) => {
    const listingId=req.params.id;
    const {  startDate, endDate } = req.body;

    const start = new Date(startDate);
    const end = new Date(endDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0)// Ignore time, compare only date

    // ⿡ Backend validation for past dates
    if (start < today || end < start) {
        req.flash("Error", "you cannot book for past days");
        return res.redirect(`/listing/${listingId}`);
    }
    // ⿢ Validate that start date is before end date
    if (start > end) {
        req.flash("Error", "Start date must before end date");
        return res.redirect(`/listing/${listingId}`);
    }

    // ⿣ Check for overlapping bookings
    const overlapping = await Booking.findOne({
        listing: listingId,
        $or: [
            {
                startDate: { $lte: end },
                endDate: { $gte: start }
            }
        ]
    });

    if (overlapping) {
        req.flash("error", "This listing is already booked during that time.");
        return res.redirect(`/listing/${listingId}`);
    }

    //save booking
    const booking=new Booking({
        listing:listingId,
        user:req.user._id,
        startDate:start,
        endDate:end
    });

    await booking.save();
    req.flash("success","successfully booked");
    res.redirect(`/listing/${listingId}`);
});

//view user booking
router.get("/mybooking",isLogedIn,async(req,res)=>{
  let bookings=  await Booking.find({user:req.user._id}).populate("listing");
  
   // remove bookings where listing is null
   bookings = bookings.filter(b => b.listing !== null);

  res.render("listings/myBooking.ejs",{bookings})
});

module.exports=router;