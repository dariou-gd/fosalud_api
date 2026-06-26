import express from 'express';
import registerAdminController from '../controllers/registerAdminController.js';

const router = express.Router();

router.route("/").post(registerAdminController.registerCustomer);
router.route("/verifyCodeEmail").post(registerAdminController.verifyEmail);

export default router; 