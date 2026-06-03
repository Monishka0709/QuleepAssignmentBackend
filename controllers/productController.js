import productModel from '../models/productModel.js';

export const getAllProductData = async (req, res) => {
    try{
        const products = await productModel.find();

        res.status(200).json({ success: true, products });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
}

export const getProductDataById = async (req, res) => {
    try{
        const productId = req.params.id;
        
        const product = await productModel.findById(productId);
        if(!product){
            return res.status(404).json({ message: 'Product not found' });
        }   
        res.status(200).json({ success: true, product });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
}

export const addProductData = async (req, res) => {
    try {
    const { name, category, price, description, imageUrl, otherImages } = req.body;

    if (!name || !category || !price) {
      return res.status(400).json({ message: "Name, category, and price are required" });
    }

    const product = await productModel.create({
      name,
      category,
      price,
      description,
      imageUrl,
      otherImages,
    });

    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateProductData = async (req, res) => {
  try {
    const { name, category, price, description, imageUrl, otherImages } = req.body;

    const product = await productModel.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    product.name = name || product.name;
    product.category = category || product.category;
    product.price = price || product.price;
    product.description = description || product.description;
    product.imageUrl = imageUrl || product.imageUrl;
    product.otherImages = otherImages || product.otherImages;

    const updatedProduct = await product.save();

    res.status(200).json(updatedProduct);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



export const deleteProduct = async (req, res) => {
  try {
    const product = await productModel.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    await product.deleteOne();

    res.status(200).json({ success: true, message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};