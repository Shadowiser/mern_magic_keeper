import { Artefact } from "../models/artefactModel.js";

// afficher tout les artefacts

export const displayAll = async (req, res) => {
  try {
    const artefacts = await Artefact.find();

    res.json(artefacts);
  } catch (e) {
    console.log(e.message);
  }
};

// afficher un seul artéfact

export const showOneArtefact = async (req, res) => {
  const { id } = req.params;
  const result = await Artefact.findById(id);
  if (!result) {
    return res.status(400).send({
      message: "Artefact introuvable",
    });
  } else {
    res.json(result);
  }
};

// créer un nouvel artefact
export const createArtefact = async (req, res) => {
  try {
    const NewArtefact = await Artefact.create(req.body);
    res.json(NewArtefact);
  } catch (e) {
    console.log(e.message);
  }
};
//modifier un artefact
export const updateArtefact = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await Artefact.findByIdAndUpdate(id, req.body);
    if (!result) {
      return res.status(400).send({
        message: "Artefact introuvable",
      });
    } else {
      res.json(result);
    }
  } catch (e) {
    console.log(e.message);
  }
};
// supprimer un artéfact
export const deleteArtefact = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await Artefact.findByIdAndDelete(id);
    if (!result) {
      return res.status(400).send({
        message: "Artefact introuvable",
      });
    }
  } catch (e) {
    console.log(e.message);
  }
};
