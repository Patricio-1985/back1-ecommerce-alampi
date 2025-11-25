import mongoose from "mongoose";
import mongoosePaginate from 'mongoose-paginate-v2';

// Definimos el esquema de producto
const productSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, index: "text", trim: true },
  thumbnails: { type: [String], default: [] },
  code: { type: String, required: true, unique: true, uppercase: true, trim: true },
  price: { type: Number, required: true, min: 0 },
  stock: { type: Number, required: true, min: 0 },
  category: { type: String, required: true, index: true, trim: true },
  status: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});

// Aplicamos el plugin de paginación
productSchema.plugin(mongoosePaginate);

// Creamos y exportamos el modelo
const Product = mongoose.model("Product", productSchema);
export default Product;