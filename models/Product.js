const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    description: {
        type: String,
        required: [true, 'Please add description'],
        trim: true
    },
    unitPrice: {
        type: Number,
        required: [true, 'Please add unit price'],
        min: 0
    },
    qtyOnHand: {
        type: Number,
        required: [true, 'Please add a Qty'],
        min: 0,
        default: 0
    }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);