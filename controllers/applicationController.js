const pool = require("../config/database");

const applyJob=async(req,res)=>{
    const jobId=req.params.id;
    try{
        const userId=req.user.id;
        const jobCheck=await pool.query(
            "SELECT * FROM jobs WHERE id=$1",
            [jobId]
        );
        if(jobCheck.rows.length === 0){
    return res.status(404).json({ message: "Job not found" });
}
       const existingApplication = await pool.query(
            "SELECT * FROM applications WHERE user_id = $1 AND job_id = $2",
            [userId, jobId]
        );
        if(existingApplication.rows.length > 0){
            return res.status(409).json({
        message: "User has already applied for this job"
    });
        }
        
            const addApplication=await pool.query(
                "INSERT INTO applications ( user_id ,job_id)  VALUES ($1, $2) RETURNING * ",
                [userId,jobId]
               
            );
             return res.status(201).json({
            message: "Job applied Successfully",
            application: addApplication.rows[0]
        });
        
    }catch (err) {
        console.error(err);
        return res.status(500).json({
            message: "Internal Server Error"
        });
    }

};

const getAllApplications=async(req,res)=>{
    try{
        const userId=req.user.id;
        const applications=await pool.query(
            "SELECT * FROM applications WHERE user_id=$1",
            [userId]
        );
        if(applications.rows.length === 0){
    return res.status(200).json({ applications: [] });
}
    return res.status(200).json({
    applications: applications.rows
});
        
    }catch (err) {
        console.error(err);
        return res.status(500).json({
            message: "Internal Server Error"
        });
    }
};

const getJobApplicants=async(req,res)=>{
    const jobId=req.params.id;
    try{
        const result = await pool.query(
            "SELECT * FROM applications WHERE job_id = $1",
            [jobId]
        );
        if(result.rows.length === 0) {
            return res.status(404).json({ message: "No applicants found" });
        }
        return res.status(200).json({ applicants: result.rows });  
}catch (err) {
        console.error(err);
        return res.status(500).json({
            message: "Internal Server Error"
        });
    }
};

const updateApplicationStatus = async (req, res) => {
    const applicationId = req.params.id;

    try {
        const { status } = req.body;
        const application = await pool.query(
        "SELECT * FROM applications WHERE id = $1",
        [applicationId]
            );

        if (application.rows.length === 0) {
            return res.status(404).json({
                message: "Application not found"
            });
        }

        await pool.query(
            `UPDATE applications
             SET status = $1
             WHERE id = $2`,
            [status, applicationId]
        );

        return res.status(200).json({
            message: "Status updated successfully"
        });

    } catch (err) {
        console.error(err);
        return res.status(500).json({
            message: "Internal Server Error"
        });
    }
};

const uploadResume = async (req, res) => {
    const applicationId = req.params.id;
    const userId = req.user.id;

    try {
        // Check if a file was uploaded
        if (!req.file) {
            return res.status(400).json({
                message: "Please upload a PDF resume"
            });
        }

        const resumeURL = req.file.path;

        // Check if the application exists and belongs to the logged-in user
        const application = await pool.query(
            `SELECT * FROM applications
             WHERE id = $1 AND user_id = $2`,
            [applicationId, userId]
        );

        if (application.rows.length === 0) {
            return res.status(403).json({
                message: "You are not authorized to upload a resume for this application"
            });
        }

        // Update resume URL
        const updatedApplication = await pool.query(
            `UPDATE applications
             SET resume_url = $1
             WHERE id = $2
             RETURNING *`,
            [resumeURL, applicationId]
        );

        return res.status(200).json({
            message: "Resume uploaded successfully",
            application: updatedApplication.rows[0]
        });

    } catch (err) {
        console.error(err);
        return res.status(500).json({
            message: "Internal Server Error"
        });
    }
};

module.exports = { applyJob,getAllApplications,getJobApplicants,updateApplicationStatus,uploadResume }

