import Cart from "../models/cart.model.js";

export const createCart = async (req, res) => {
  try {
    const cart = new Cart();
    await cart.save();
    res.status(201).json({ status: "success", payload: cart });
  } catch (error) {
    res.status(500).json({ status: "error", message: "Error al crear carrito" });
  }
};

export const getCartById = async (req, res) => {
  try {
    const { cid } = req.params;
    const cart = await Cart.findById(cid).populate("products.product");
    if (!cart) return res.status(404).json({ status: "error", message: "Carrito no encontrado" });
    res.status(200).json({ status: "success", payload: cart });
  } catch (error) {
    res.status(500).json({ status: "error", message: "Error al obtener carrito" });
  }
};

export const addProductToCart = async (req, res) => {
  try {
    const { cid, pid } = req.params;
    const { quantity = 1 } = req.body;

    if (quantity < 1) {
      return res.status(400).json({ status: "error", message: "Cantidad debe ser mayor a 0" });
    }

    const cart = await Cart.findById(cid);
    if (!cart) return res.status(404).json({ status: "error", message: "Carrito no encontrado" });

    const itemIndex = cart.products.findIndex(p => p.product.toString() === pid);
    if (itemIndex > -1) {
      cart.products[itemIndex].quantity = quantity;
    } else {
      cart.products.push({ product: pid, quantity });
    }

    await cart.save();
    const updatedCart = await cart.populate("products.product");
    res.status(200).json({ status: "success", payload: updatedCart });
  } catch (error) {
    res.status(500).json({ status: "error", message: "Error al agregar o actualizar producto" });
  }
};

//borrar producto
export const deleteProductFromCart = async (req, res) => {
  try {
    const { cid, pid } = req.params;
    const cart = await Cart.findById(cid);
    if (!cart) return res.status(404).json({ status: "error", message: "Carrito no encontrado" });

    cart.products = cart.products.filter(p => p.product.toString() !== pid);
    await cart.save();

    const updatedCart = await cart.populate("products.product");
    res.status(200).json({ status: "success", payload: updatedCart });
  } catch (error) {
    res.status(500).json({ status: "error", message: "Error al eliminar producto" });
  }
};

//eliminar carro vacio 
export const deleteEmptyCarts = async (req, res) => {
  try {
    const result = await Cart.deleteMany({
      $or: [
        { "products": { $exists: true, $size: 0 } },
        { "products": { $eq: [] } },
        { "products.0": { $exists: false } }
      ]
    });

    res.status(200).json({
      status: "success",
      message: `${result.deletedCount} carrito(s) vacío(s) eliminado(s)`
    });
  } catch (error) {
    console.error("Error al eliminar carritos vacíos:", error);
    res.status(500).json({
      status: "error",
      message: "Error al eliminar carritos vacíos"
    });
  }
};

//vaciar carrito
export const clearCart = async (req, res) => {
  try {
    const { cid } = req.params;
    const cart = await Cart.findById(cid);
    if (!cart) return res.status(404).json({ status: "error", message: "Carrito no encontrado" });

    cart.products = [];
    await cart.save();

    const updatedCart = await cart.populate("products.product");
    res.status(200).json({ status: "success", payload: updatedCart });
  } catch (error) {
    res.status(500).json({ status: "error", message: "Error al vaciar carrito" });
  }
};

