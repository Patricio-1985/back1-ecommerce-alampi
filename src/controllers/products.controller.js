import Product from "../models/product.model.js";

export const getProducts = async (req, res) => {
  try {
    const { limit = 10, page = 1, sort, query } = req.query;

    let filter = {};
    if (query) {
      if (query === "true" || query === "false") {
        filter.status = query === "true";
      } else {
        filter.category = query;
      }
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

    const base = `/api/products?limit=${limit}&query=${query || ""}&sort=${sort || ""}`;
    const prevLink = result.hasPrevPage ? `${base}&page=${result.prevPage}` : null;
    const nextLink = result.hasNextPage ? `${base}&page=${result.nextPage}` : null;

    const response = {
      status: "success",
      payload: result.docs,
      totalPages: result.totalPages,
      prevPage: result.prevPage,
      nextPage: result.nextPage,
      page: result.page,
      hasPrevPage: result.hasPrevPage,
      hasNextPage: result.hasNextPage,
      prevLink,
      nextLink
    };

    res.status(200).json(response);
  } catch (error) {
    res.status(500).json({ status: "error", message: "Error al obtener productos" });
  }
};

export const createProduct = async (req, res) => {
  try {
    const product = new Product(req.body);
    await product.save();
    res.status(201).json({ status: "success", payload: product });
  } catch (error) {
    res.status(500).json({ status: "error", message: "Error al crear producto" });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const { pid } = req.params;
    const updated = await Product.findByIdAndUpdate(pid, req.body, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ status: "error", message: "Producto no encontrado" });
    res.status(200).json({ status: "success", payload: updated });
  } catch (error) {
    res.status(500).json({ status: "error", message: "Error al actualizar producto" });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const { pid } = req.params;
    const deleted = await Product.findByIdAndDelete(pid);
    if (!deleted) return res.status(404).json({ status: "error", message: "Producto no encontrado" });
    res.status(200).json({ status: "success", payload: deleted });
  } catch (error) {
    res.status(500).json({ status: "error", message: "Error al eliminar producto" });
  }
};
