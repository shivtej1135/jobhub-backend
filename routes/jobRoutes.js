const express = require('express');
const router = express.Router();
const {createJob,getAllJobs,getJobBYId,updateJob,deleteJob}=require("../controllers/jobController");
const verifyToken = require('../middleware/authMiddleware');
const verifyRecruiter=require('../middleware/roleMiddleware')

router.post('/', verifyToken, verifyRecruiter,createJob);
router.get('/',getAllJobs);
router.get('/:id', getJobBYId);
router.put('/:id', verifyToken, verifyRecruiter,updateJob);
router.delete('/:id', verifyToken,verifyRecruiter, deleteJob);
module.exports = router;


