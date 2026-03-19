const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema({
    text: String,
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    createdAt: { type: Date, default: Date.now }
});

const designFileSchema = new mongoose.Schema({
    url: String,
    version: Number,
    uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    isApproved: { type: Boolean, default: false },
    comments: [commentSchema]
});

const timelineSchema = new mongoose.Schema({
    stage: String,
    status: String,
    timestamp: { type: Date, default: Date.now },
    note: String
});

const productSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    status: {
        type: String,
        enum: ['PENDING', 'ACCEPTED', 'REJECTED'],
        default: 'PENDING'
    },
    stage: {
        type: String,
        enum: ['PLANNING', 'DESIGNING', 'MANUFACTURING', 'QUALITY', 'COMPLETED'],
        default: 'PLANNING'
    },
    designFiles: [designFileSchema],
    designProgress: { type: Number, default: 0 },
    manufacturingProgress: { type: Number, default: 0 },
    expectedCompletionDate: Date,
    timeline: [timelineSchema]
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
