const express = require('express');
const router = express.Router();
const auth = require('../middlewares/authMiddleware');
const role = require('../middlewares/roleMiddleware');
const { updateProgress, setDate } = require('../controllers/manufacturingController');

router.use(auth);

router.put('/progress', role(['MANUFACTURER']), updateProgress);
router.put('/date', role(['MANUFACTURER']), setDate);

module.exports = router;
