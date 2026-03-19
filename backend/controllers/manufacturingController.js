const Product = require('../models/Product');
const sendEmail = require('../utils/email');

exports.updateProgress = async (req, res) => {
    try {
        const { productId, progress } = req.body;
        const product = await Product.findById(productId);

        if (!product) return res.status(404).json({ message: 'Product not found' });
        if (product.stage !== 'MANUFACTURING') return res.status(400).json({ message: 'Product is not in MANUFACTURING stage' });

        product.manufacturingProgress = progress;

        if (progress === 100) {
            product.stage = 'QUALITY';
            product.timeline.push({ stage: 'QUALITY', status: 'in-progress', note: 'Manufacturing completed, pending quality check' });

            await sendEmail({
                email: process.env.EMAIL_USER || 'admin@workflowsystem.com',
                subject: `Manufacturing Complete: ${product.title}`,
                message: `Manufacturing for "${product.title}" is 100% complete and is ready for Quality Check.`
            });
        }

        await product.save();
        req.io.emit('progressUpdated', product);
        res.json(product);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

exports.setDate = async (req, res) => {
    try {
        const { productId, date } = req.body;
        const product = await Product.findById(productId);

        if (!product) return res.status(404).json({ message: 'Product not found' });

        product.expectedCompletionDate = new Date(date);
        await product.save();

        req.io.emit('dateUpdated', product);
        res.json(product);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};
