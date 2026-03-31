const express = require('express');
const router = express.Router();
const { getAppliances, addAppliance } = require('../controllers/applianceController');

router.get('/', getAppliances);
router.post('/', addAppliance);

module.exports = router;
