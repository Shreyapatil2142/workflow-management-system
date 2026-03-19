const Product = require('../models/Product');
const sendEmail = require('../utils/email');

exports.uploadDesign = async (req, res) => {
    try {
        const { productId, url, version } = req.body;
        const product = await Product.findById(productId);

        if (!product) return res.status(404).json({ message: 'Product not found' });
        if (product.stage !== 'DESIGNING') return res.status(400).json({ message: 'Product is not in DESIGNING stage' });

        product.designFiles.push({
            url,
            version: version || product.designFiles.length + 1,
            uploadedBy: req.user.id
        });

        product.timeline.push({ stage: 'DESIGNING', status: 'done', note: 'New design uploaded' });
        await product.save();

        req.io.emit('designUploaded', product);
        res.json(product);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

exports.addComment = async (req, res) => {
    try {
        const { productId, designId, text } = req.body;
        const product = await Product.findById(productId);

        if (!product) return res.status(404).json({ message: 'Product not found' });

        const design = product.designFiles.id(designId);
        if (!design) return res.status(404).json({ message: 'Design not found' });

        design.comments.push({ text, userId: req.user.id });
        await product.save();

        req.io.emit('commentAdded', product);
        res.json(product);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

exports.approveDesign = async (req, res) => {
    try {
        const { productId, designId } = req.body;
        const product = await Product.findById(productId);

        if (!product) return res.status(404).json({ message: 'Product not found' });

        if (product.customerId.toString() !== req.user.id) {
            return res.status(403).json({ message: 'Only the customer can approve' });
        }

        const design = product.designFiles.id(designId);
        if (!design) return res.status(404).json({ message: 'Design not found' });

        design.isApproved = true;
        product.stage = 'MANUFACTURING';
        product.timeline.push({ stage: 'MANUFACTURING', status: 'in-progress', note: 'Design approved, moved to manufacturing' });

        await product.save();
        req.io.emit('designApproved', product);

        await sendEmail({
            email: process.env.EMAIL_USER || 'admin@workflowsystem.com',
            subject: `Design Approved: ${product.title}`,
            message: `The design for "${product.title}" has been approved by the customer. It is now moved to the MANUFACTURING stage.`
        });

        res.json(product);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

exports.updateProgress = async (req, res) => {
    try {
        const { productId, progress } = req.body;
        const product = await Product.findById(productId);

        if (!product) return res.status(404).json({ message: 'Product not found' });
        if (product.stage !== 'DESIGNING') return res.status(400).json({ message: 'Product is not in DESIGNING stage' });

        product.designProgress = progress;
        await product.save();

        req.io.emit('progressUpdated', product);
        res.json(product);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};
