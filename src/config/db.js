import mongoose from "mongoose";

const connectMongoDb = async () => {
  try {
    console.log("Intentando conectar a:", process.env.URI_MONGODB);
    await mongoose.connect(process.env.URI_MONGODB);
    console.log("Conectado a MongoDB");
  } catch (error) {
    console.error("Error al conectar con MongoDB:", error.message); // Muestra el error
  }
};

export default connectMongoDb;
