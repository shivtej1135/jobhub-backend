const express = require('express');
const router=express.Router();
const{applyJob, getAllApplications, getJobApplicants,updateApplicationStatus}=require("../controllers/applicationController");
const verifyToken = require('../middleware/authMiddleware');
const verifyRecruiter=require('../middleware/roleMiddleware')


router.post("/apply/:id", verifyToken, applyJob);
router.get("/my-applications",verifyToken,getAllApplications);
router.get("/jobApplicants/:id",verifyToken,verifyRecruiter,getJobApplicants);
router.patch("/updateStatus/:id",verifyToken,verifyRecruiter,updateApplicationStatus);
module.exports = router;