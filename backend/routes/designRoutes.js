const express = require('express');
const router = express.Router();
const auth = require('../middlewares/authMiddleware');
const role = require('../middlewares/roleMiddleware');
const { upload } = require('../utils/cloudinary');
const { uploadDesign, addComment, approveDesign, updateProgress } = require('../controllers/designController');

router.use(auth);

router.post('/upload', role(['DESIGNER']), upload.single('designFile'), (req, res, next) => {
    if (req.file) req.body.url = req.file.path;
    next();
}, uploadDesign);
router.post('/comment', addComment);
router.put('/approve', role(['CUSTOMER']), approveDesign);
router.put('/progress', role(['DESIGNER']), updateProgress);

module.exports = router;
