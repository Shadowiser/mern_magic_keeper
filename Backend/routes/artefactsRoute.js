import express from "express";
const router = express.Router();
import {
  displayAll,
  createArtefact,
  updateArtefact,
  deleteArtefact,
  showOneArtefact,
} from "../controllers/artefactController.js";
router.get("/", displayAll);
router.get("/:id", showOneArtefact);
router.post(`/`, createArtefact);
router.put(`/:id`, updateArtefact);
router.delete(`/:id`, deleteArtefact);
export default router;
