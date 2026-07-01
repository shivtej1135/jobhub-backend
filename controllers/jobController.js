const pool = require("../config/database");

const createJob = async(req,res)=>{
    const {title, description, company_name, location, salary, job_type}=req.body;
    try{
    const posted_by = req.user.id;
        const addJob=await pool.query(
             `INSERT INTO jobs (title, description, company_name, location, salary, job_type,posted_by)
             VALUES ($1, $2, $3, $4,$5,$6,$7)`,
            [title, description, company_name, location, salary, job_type,posted_by]
        );
        return res.status(201).json({message: "Job created successfully"});
    }catch (err) {
        console.error(err);
        return res.status(500).json({
            message: "Internal Server Error"
        });
    }
}

const getAllJobs=async(req,res)=>{
    try{
    const getJob=await pool.query(
        `SELECT * FROM jobs`
    );
    return res.status(200).json({ jobs: getJob.rows });
    }catch(err){
    console.error(err);
     return res.status(500).json({
            message: "Internal Server Error"
        });
    }
}

const getJobBYId=async(req,res)=>{
    const identity=req.params.id;
    try{
        const getJobId=await pool.query(
            `SELECT * FROM jobs where id=$1 `,
            [identity]
        );
        if(getJobId.rows.length>0){
        return res.status(200).json({id:getJobId.rows[0]});
        }
        else{
            return res.status(404).json({message:"Job Not Found"})
        }
    }catch(err){
    console.error(err);
     return res.status(500).json({
            message: "Internal Server Error"
        });
    }
}

const updateJob=async(req,res)=>{
    const id=req.params.id;
    const { title, description, company_name, location, salary, job_type } = req.body;
    try{
        // Step 1: Check if job exists
        const jobResult = await pool.query(
            `SELECT * FROM jobs WHERE id=$1`,
            [id]
        );

        if (jobResult.rows.length === 0) {
            return res.status(404).json({ message: "Job Not Found" });
        }
        const job=jobResult.rows[0];

        // Step 2: Check ownership
        if(job.posted_by !== req.user.id) {
            return res.status(403).json({ message: "You are not authorized to update this job" });
        }
        const updatedJob=await pool.query(
            `UPDATE jobs 
             SET title=$1, description=$2, company_name=$3, location=$4, salary=$5, job_type=$6
             WHERE id=$7
             RETURNING *`,
            [title, description, company_name, location, salary, job_type, id]
        );

        return res.status(200).json({ message: "Job updated successfully", job: updatedJob.rows[0] });
    }catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Internal Server Error" });
    }
    };

    const deleteJob=async(req,res)=>{
        const id=req.params.id;
        try{
             // Step 1: Check if job exists
        const jobResult = await pool.query(
            `SELECT * FROM jobs WHERE id=$1`,
            [id]
        );
        if (jobResult.rows.length === 0) {
            return res.status(404).json({ message: "Job Not Found" });
        }
        const job=jobResult.rows[0];
         // Step 2: Check ownership
        if(job.posted_by !== req.user.id) {
            return res.status(403).json({ message: "You are not authorized to delete this job" });
        }
        const deletedJob=await pool.query(
            `DELETE FROM jobs
            WHERE id=$1`,
            [id]
        );
        return res.status(200).json({ message: "Job deleted successfully" });
        }catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Internal Server Error" });
    }
    }


module.exports = { createJob,getAllJobs,getJobBYId,updateJob,deleteJob };