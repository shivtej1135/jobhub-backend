const express = require('express');
const router = express.Router();
const {createJob,getAllJobs,getJobBYId,updateJob,deleteJob}=require("../controllers/jobController");
const verifyToken = require('../middleware/authMiddleware');
const verifyRecruiter=require('../middleware/roleMiddleware');
const {jobValidater}=require("../validators/jobValidators");
const validationMiddleware=require("../middleware/validationMiddleware");

router.post('/', verifyToken, verifyRecruiter,jobValidater,validationMiddleware,createJob);
router.get('/',getAllJobs);
router.get('/:id', getJobBYId);
router.put('/:id', verifyToken, verifyRecruiter,jobValidater,validationMiddleware,updateJob);
router.delete('/:id', verifyToken,verifyRecruiter, deleteJob);
module.exports = router;


