import express from "express";
import Product from "../models/product.model.js";
import Cart from "../models/cart.model.js";

const router = express.Router();

// Ruta principal: / -> renderiza home.hbs
router.get("/", (req, res) => {
  res.render("home");
});

// Ruta: /products -> lista todos los productos con paginación
router.get("/products", async (req, res) => {
  try {
    const { limit = 10, page = 1, sort, query } = req.query;

    let filter = {};
    
    if (query) {
      filter.$or = [
        { category: query },
        { status: query === "true" }
      ];
    }

    let sortOptions = {};
    if (sort === "asc") sortOptions.price = 1;
    if (sort === "desc") sortOptions.price = -1;

    const result = await Product.paginate(filter, {
      limit: parseInt(limit),
      page: parseInt(page),
      sort: sortOptions,
      lean: true
    });

    res.render("products", {
      products: result.docs,
      totalPages: result.totalPages,
      prevPage: result.prevPage,
      nextPage: result.nextPage,
      page: result.page,
      hasPrevPage: result.hasPrevPage,
      hasNextPage: result.hasNextPage,
      prevLink: result.prevLink,
      nextLink: result.nextLink,
      sort,
      query
    });
  } catch (error) {
    res.status(500).send("Error al cargar los productos");
  }
});

// Ruta: /products/:pid -> ver un producto individual
router.get("/products/:pid", async (req, res) => {
  try {
    const { pid } = req.params;
    const product = await Product.findById(pid);
    if (!product) return res.status(404).send("Producto no encontrado");
    res.render("product", { product });
  } catch (error) {
    res.status(500).send("Error al cargar el producto");
  }
});

// Ruta: /carts/:cid -> ver un carrito específico
router.get("/carts/:cid", async (req, res) => {
  try {
    const { cid } = req.params;
    const cart = await Cart.findById(cid).populate("products.product");
    if (!cart) return res.status(404).send("Carrito no encontrado");
    res.render("cart", { cart });
  } catch (error) {
    res.status(500).send("Error al cargar el carrito");
  }
});

export default router;