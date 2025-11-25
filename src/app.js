import express from "express";
import connectMongoDb from "./config/db.js";
import dotenv from "dotenv";
import cors from "cors";
import productRouter from "./routes/products.router.js";
import cartRouter from "./routes/carts.router.js";
import viewsRouter from "./routes/views.router.js";
import { engine } from "express-handlebars";

dotenv.config();
const app = express();

// Motor de plantillas con opciones para resolver el error
app.engine("handlebars", engine({
  runtimeOptions: {
    allowProtoPropertiesByDefault: true,
    allowProtoMethodsByDefault: true
  },
  helpers: {
    eq: (a, b) => a === b
  }
}));
app.set("view engine", "handlebars");
app.set("views", "./src/views");

// Middleware
app.use(express.json());
app.use(cors());
app.use(express.static('src/public'));


// Rutas
app.use("/", viewsRouter);
app.use("/api/products", productRouter);
app.use("/api/carts", cartRouter);

// Middleware 404
app.use((req, res) => {
  res.status(404).json({ status: "error", message: "Ruta no encontrada" });
});

// Conectar a DB y levantar servidor
const startServer = async () => {
  try {
    await connectMongoDb();
    app.listen(8080, () => {
      console.log("Servidor iniciado correctamente!!");
    });
  } catch (error) {
    console.error("Error al iniciar el servidor:", error);
  }
};

startServer();
