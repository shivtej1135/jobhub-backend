const { body } = require('express-validator');
const jobValidater=[
    body("title")
        .notEmpty()
        .withMessage("Title of the job can not be Empty"),
    body("description")
        .notEmpty()
        .withMessage("Description of the job can not be Empty"),
    body("company_name")
        .notEmpty()
        .withMessage("Company name can not be empty"),
    body("location")
        .notEmpty()
        .withMessage("Location can not be empty"),
    body("salary")
        .notEmpty()
        .withMessage("Salary is required")
        .isInt({ min: 1 })
        .withMessage("Salary must be a number"),
    body("job_type")
        .notEmpty()
        .withMessage("Job Type is required")
        .isIn(["Full-time", "Part-time", "Remote", "Contract"])
        .withMessage("Enter a valid job type")
];
module.exports={jobValidater};