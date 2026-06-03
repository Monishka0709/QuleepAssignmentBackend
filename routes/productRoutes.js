import express from "express";
import {
  addProductData,
  updateProductData,
  getProductDataById,
  getAllProductData,
  deleteProduct,
} from "../controllers/productController.js";

const productRouter = express.Router();

productRouter.post("/", addProductData);
productRouter.get("/", getAllProductData);
productRouter.get("/:id", getProductDataById);
productRouter.put("/:id", updateProductData);
productRouter.delete("/:id", deleteProduct);

export default productRouter;
