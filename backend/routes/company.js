const express = require('express');
const router = express.Router();
const companyController = require('../controllers/companyController');
const auth = require('../middleware/auth');

router.post('/register', auth, companyController.registerCompany);
router.get('/profile', auth, companyController.getCompanyProfile);
router.put('/profile', auth, companyController.updateCompanyProfile);

module.exports = router;