const express = require('express');
const router = express.Router();

const { searchAadhaar } = require('../controllers/aadhaar.controller');

router.get('/search', searchAadhaar);

module.exports = router;