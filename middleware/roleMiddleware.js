 const verifyRecruiter=(req, res, next)=>{
    const recruiterValue=req.user.role;
    if(recruiterValue !== 'recruiter'){
        return res.status(403).json({message:"Not a recruiter"});
    }
    next();
 }
 module.exports = verifyRecruiter;