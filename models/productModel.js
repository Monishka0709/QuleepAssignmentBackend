import mongoose from 'mongoose';


const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true,
    },
    price: {
        type: Number,
        required: true
    },
    description: {
        type: String,
        default:''
    },
    createdAt: {
        type: String,
        default: new Date().toISOString()
    },
    imageUrl: {
        type: String,
        default: 'https://is3-ssl.mzstatic.com/image/thumb/Purple113/v4/60/b1/7b/60b17b88-df47-e5fa-1cd3-e727a928e35b/source/512x512bb.jpg'
    },
    otherImages: {
        type: [String],
        default: []
    }



},{timestamps: true});

const productModel = mongoose.models.product || mongoose.model('product', productSchema);
export default productModel;