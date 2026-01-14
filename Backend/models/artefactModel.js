import mongoose from "mongoose";
const artifactSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Un artefact doit avoir un nom !"],
      unique: true,
      trim: true,
      maxlength: [50, "Le nom ne peut pas dépasser 50 caractères"],
    },
    description: {
      type: String,
      required: [true, "Ajoute une description magique !"],
      maxlength: [500, "La description est trop longue, maître des arcanes"],
    },
    type: {
      type: String,
      required: true,
      enum: {
        values: [
          "Arme",
          "Armure",
          "Potion",
          "Anneau",
          "Baguette",
          "Grimoire",
          "Relique",
          "Autre",
        ],
        message: "Type non valide. Choisis parmi : Arme, Armure, Potion, etc.",
      },
    },
    rarity: {
      type: String,
      required: true,
      enum: ["Commun", "Peu commun", "Rare", "Épique", "Légendaire"],
      default: "Commun",
    },
    power: {
      type: Number,
      required: true,
      min: [1, "La puissance minimale est 1"],
      max: [
        1000,
        "Une puissance supérieure à 1000 risquerait de détruire le royaume !",
      ],
    },
    enchantedBy: {
      type: String,
      trim: true,
      default: "Inconnu",
    },
  },
  {
    timestamps: true,
  }
);

export const Artefact = mongoose.model("Artefact", artifactSchema);
