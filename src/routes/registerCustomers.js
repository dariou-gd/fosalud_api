import express from 'express';
import registerCustomerController from '../controllers/registerCustomerController.js';

const router = express.Router();

router.route("/").post(registerCustomerController.registerCustomer);
router.route("/verifyCodeEmail").post(registerCustomerController.verifyEmail);

export default router; 