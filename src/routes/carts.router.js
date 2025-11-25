import { Router } from "express";
import { 
  createCart, 
  getCartById, 
  addProductToCart, 
  deleteProductFromCart, 
  clearCart, 
  deleteEmptyCarts 
} from "../controllers/carts.controller.js";

const cartsRouter = Router();

// Rutas específicas primero
cartsRouter.delete("/empty", deleteEmptyCarts);

// Rutas dinámicas después
cartsRouter.post("/", createCart);
cartsRouter.get("/:cid", getCartById);
cartsRouter.put("/:cid/products/:pid", addProductToCart);
cartsRouter.delete("/:cid/products/:pid", deleteProductFromCart);
cartsRouter.delete("/:cid", clearCart);

export default cartsRouter;