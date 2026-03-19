const Product = require('../models/Product');
const User = require('../models/User');
const sendEmail = require('../utils/email');

exports.createProduct = async (req, res) => {
    try {
        const { title, description, customerEmail } = req.body;

        let customer = await User.findOne({ email: customerEmail, role: 'CUSTOMER' });
        if (!customer) {
            return res.status(404).json({ message: 'Customer not found. Please register customer first.' });
        }

        const product = new Product({
            title,
            description,
            customerId: customer._id,
            createdBy: req.user.id,
            timeline: [{ stage: 'REQUIREMENT', status: 'done', note: 'Product created by Marketing' }]
        });

        await product.save();
        req.io.emit('productCreated', product);
        res.status(201).json(product);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.getProducts = async (req, res) => {
    try {
        let query = {};
        if (req.user.role === 'CUSTOMER') {
            query.customerId = req.user.id;
        }

        const products = await Product.find(query)
            .populate('customerId', 'name email')
            .populate('createdBy', 'name')
            .sort({ createdAt: -1 });

        res.json(products);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id)
            .populate('customerId', 'name email')
            .populate('createdBy', 'name')
            .populate('designFiles.uploadedBy', 'name')
            .populate('designFiles.comments.userId', 'name');

        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }

        if (req.user.role === 'CUSTOMER' && product.customerId._id.toString() !== req.user.id) {
            return res.status(403).json({ message: 'Access denied' });
        }

        res.json(product);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.acceptProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id).populate('createdBy', 'email name');
        if (!product) return res.status(404).json({ message: 'Product not found' });

        product.status = 'ACCEPTED';
        product.stage = 'PLANNING';
        product.timeline.push({ stage: 'PLANNING', status: 'done', note: 'Accepted by Director' });

        await product.save();
        req.io.emit('productUpdated', product);

        if (product.createdBy && product.createdBy.email) {
            await sendEmail({
                email: product.createdBy.email,
                subject: `Product Accepted: ${product.title}`,
                message: `Your product "${product.title}" has been accepted by the Director and moved to PLANNING.`
            });
        }

        res.json(product);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

exports.rejectProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).json({ message: 'Product not found' });

        product.status = 'REJECTED';
        product.timeline.push({ stage: 'REQUIREMENT', status: 'rejected', note: 'Rejected by Director' });

        await product.save();
        req.io.emit('productUpdated', product);
        res.json(product);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

exports.changeStage = async (req, res) => {
    try {
        const { stage, note } = req.body;
        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).json({ message: 'Product not found' });

        product.stage = stage;
        product.timeline.push({ stage, status: 'in-progress', note: note || `Moved to ${stage}` });

        await product.save();
        req.io.emit('stageChanged', product);
        res.json(product);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};
