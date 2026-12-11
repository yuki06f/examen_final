import { body } from "express-validator";

export const registerValidator = [
    body("name").isString().bail().trim().notEmpty().withMessage("name is required"),
    body("lastName").isString().bail().trim().notEmpty().withMessage("lastName is required"),
    body("email").isString().bail().isEmail().withMessage("invalid email"),
    body("age").isInt({ min: 0, max: 100 }).withMessage("age must be between 0 and 100"),
    body("password").isString().bail().matches(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}$/).withMessage("invalid password"),
    body("repeatPassword").custom((val, { req }) => val === req.body.password).withMessage("passwords do not match"),
];

export const loginValidator = [
    body("email").isString().bail().isEmail().withMessage("invalid email"),
    body("password").isString().bail().notEmpty().withMessage("password is required"),
];