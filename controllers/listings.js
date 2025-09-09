const Listing=require("../models/listing")

module.exports.index=async (req,res)=>{
    let allListing =await Listing.find({});

    allListing.forEach(l => {
    if (l.price === null || l.price === undefined) {
        console.log(`Listing "${l.title || 'Untitled'}" has no price!`);
    }
    });
    res.render("listings/index.ejs",{allListing});
};

module.exports.renderNewForm=(req,res)=>{
    res.render("listings/new.ejs",)
};

module.exports.showListing=async (req,res)=>{
    let {id}=req.params;
   const listing=await Listing.findById(id)
   .populate({
    path:"reviews",
    populate:{
        path:"author",
    },
})
   .populate("owner");
   if(!listing){
    req.flash("error","Listing you requested for doesn't exist!");
     return res.redirect("/listing")
   }
   res.render("listings/show.ejs",{listing});
};

module.exports.createlisting=async(req,res,next)=>{
    let url=req.file.path;
    let filename=req.file.filename;
    const newListing=new Listing(req.body.listing);
      newListing.owner=req.user._id;
      newListing.image={url,filename};
      await newListing.save();
      req.flash("success","new listing created!");
      res.redirect("/listing");
};

module.exports.renderEditForm=async (req,res)=>{
     let {id}=req.params;
   const listing=await Listing.findById(id);
   if(!listing){
    req.flash("error","Listing you requested for doesn't exist!");
     return res.redirect("/listing")
   }
   let originalImageUrl=listing.image.url;
   originalImageUrl=originalImageUrl.replace("/upload","/upload/w_200");
   res.render("listings/edit.ejs",{listing,originalImageUrl});
}

module.exports.updateListing=async(req,res)=>{
    let {id}=req.params;
    const listing=await Listing.findByIdAndUpdate(id,{...req.body.listing});
    
    if(typeof req.file !=="undefined"){
    let url=req.file.path;
    let filename=req.file.filename;
    listing.image={url,filename};
    await listing.save();
    }
    
    req.flash("success"," Listing Updated!");
    res.redirect(`/listing/${id}`);
};

module.exports.destroyListing=async(req,res)=>{
    let {id}=req.params;
    let deletedListing=await Listing.findByIdAndDelete(id);
    console.log(deletedListing);
    req.flash("success","Listing Deleted!");
    res.redirect("/listing");
};
