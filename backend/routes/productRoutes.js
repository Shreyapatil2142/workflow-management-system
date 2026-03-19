const express = require('express');
const router = express.Router();
const auth = require('../middlewares/authMiddleware');
const role = require('../middlewares/roleMiddleware');
const {
    createProduct,
    getProducts,
    getProductById,
    acceptProduct,
    rejectProduct,
    changeStage
} = require('../controllers/productController');

router.use(auth);

router.post('/', role(['MARKETING']), createProduct);
router.get('/', getProducts);
router.get('/:id', getProductById);
router.put('/:id/accept', role(['DIRECTOR']), acceptProduct);
router.put('/:id/reject', role(['DIRECTOR']), rejectProduct);
router.put('/:id/stage', role(['DIRECTOR']), changeStage);

module.exports = router;
