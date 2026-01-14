import express from "express";
import cors from "cors";
import { PORT, MongoDBURI } from "./config.js";
import morgan from "morgan";
import artefactsRoute from "./routes/artefactsRoute.js";
import mongoose from "mongoose";
const app = express();

app.use(express.json()).use(cors()).use(morgan("dev"));

// Accueil
app.get("/", (req, res) => {
  res.send("Bienvenue sur notre serveur de Alexia garden");
});
//declenchement des artefacts
app.use("/artefacts", artefactsRoute);
// ouverture du serveur
mongoose
  .connect(MongoDBURI)
  .then(() => {
    console.log("Connecté à la base de donnée !");
    app.listen(PORT, () => {
      console.log(`Serveur lancé sur http://localhost:${PORT}`);
    });
  })
  .catch((e) => {
    console.log(`Erreur de connexion à MongoDB :${e.message}`);
  });
