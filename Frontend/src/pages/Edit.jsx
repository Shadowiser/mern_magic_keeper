import React, { useEffect, useState } from "react";
import axios from "axios";
import Backbtn from "../components/Backbtn";
import { useNavigate, useParams } from "react-router-dom";
import Loader from "../components/Loarder";
import DotGrid from "../components/Dot";
const Edit = () => {
  const [active, setActive] = useState(false);
  const handleBtn = () => {
    active ? setActive(false) : setActive(true);
  };
  const [loading, setLoading] = useState(false);
  // les usestate des éléments
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState("Arme");
  const [rarity, setRarity] = useState("Commun");
  const [power, setPower] = useState(1);
  const [enchantedBy, setEnchantedBy] = useState("Inconnu");
  const navigate = useNavigate();
  const { id } = useParams();
  const [artefacts, setArtefacts] = useState({});
  useEffect(() => {
    const fetchArtefacts = async () => {
      try {
        const response = await axios.get(
          `http://localhost:5555/artefacts/${id}`
        );
        setArtefacts(response.data);
      } catch (e) {
        console.error(e.message);
      }
    };
    fetchArtefacts();
  }, [id]);
  //la fonction d'axios
  function handleEditBtn() {
    setLoading(true);
    const data = {
      name,
      description,
      type,
      rarity,
      power,
      enchantedBy,
    };
    axios
      .put(`http://localhost:5555/artefacts/${id}`, data)
      .then(() => {
        setLoading(false);
        navigate("/");
      })
      .catch((e) => {
        alert("Une erreur est survenue veuillez regarder la console ");
        console.error(e.message);
      });
  }

  return (
    <div className="flex flex-col justify-center  gap-5">
      <Backbtn active={active} setActive={handleBtn} />

      {loading ? (
        <div className="flex justify-center items-center my-15">
          <Loader />
        </div>
      ) : (
        ""
      )}
      <DotGrid
        baseColor="#070d08"
        activeColor="#07460b"
        className="absolute -z-5 hidden sm:block h-250 "
        dotSize={5}
      />
      <div className="container mx-auto max-w-2xl px-4 py-8">
        {/* En-tête */}
        <div className="text-center mb-10">
          <h1 className="font-snowburst text-5xl md:text-6xl text-info mb-3">
            Bureau de modification
          </h1>
          <p className="text-xl md:text-2xl font-cinzel font-semibold text-base-content/80">
            Modifier{" "}
            <span className="font-bold text-info">
              {artefacts?.name || "l'artefact"}
            </span>
          </p>
        </div>

        <div className="card bg-base-200/40 shadow-xl backdrop-blur-sm border border-base-content/10">
          <div className="card-body gap-6 max-w-xl mx-auto w-full">
            {/* Nom */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">
                  Nom de l'artefact
                </span>
                <span className="label-text-alt text-info font-medium">
                  Actuel : {artefacts?.name || "—"}
                </span>
              </label>
              <input
                type="text"
                placeholder="Ex: Lame de l'Aurore Écarlate"
                className="input input-bordered input-success w-full"
                defaultValue={artefacts?.name || ""}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            {/* Description */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Description</span>
                <span className="label-text-alt text-info font-medium">
                  Actuel : {artefacts?.description ? "présente" : "aucune"}
                </span>
              </label>
              <textarea
                placeholder="Décrivez ses pouvoirs, son histoire, ses particularités..."
                className="textarea textarea-bordered textarea-success w-full min-h-[8rem]"
                defaultValue={artefacts?.description || ""}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            {/* Type */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">
                  Type d'artefact
                </span>
                <span className="label-text-alt text-info font-medium">
                  Actuel : {artefacts?.type || "—"}
                </span>
              </label>
              <select
                className="select select-bordered select-primary w-full"
                defaultValue={artefacts?.type || ""}
                onChange={(e) => setType(e.target.value)}
              >
                <option value="" disabled>
                  — Choisissez un type —
                </option>
                <option value="Arme">Arme</option>
                <option value="Armure">Armure</option>
                <option value="Potion">Potion</option>
                <option value="Anneau">Anneau</option>
                <option value="Baguette">Baguette</option>
                <option value="Grimoire">Grimoire</option>
                <option value="Relique">Relique</option>
                <option value="Autre">Autre</option>
              </select>
            </div>

            {/* Rareté */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Rareté</span>
                <span className="label-text-alt text-info font-medium">
                  Actuel : {artefacts?.rarity || "—"}
                </span>
              </label>
              <select
                className="select select-bordered select-primary w-full"
                defaultValue={artefacts?.rarity || "Commun"}
                onChange={(e) => setRarity(e.target.value)}
              >
                <option value="Commun">Commun</option>
                <option value="Peu commun">Peu commun</option>
                <option value="Rare">Rare</option>
                <option value="Épique">Épique</option>
                <option value="Légendaire">Légendaire</option>
              </select>
            </div>

            {/* Puissance */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">
                  Puissance (1-1000)
                </span>
                <span className="label-text-alt text-info font-medium">
                  Actuel : {artefacts?.power ?? "—"}
                </span>
              </label>
              <input
                type="number"
                min={1}
                max={1000}
                className="input input-bordered input-success w-full"
                defaultValue={artefacts?.power || ""}
                onChange={(e) => setPower(Number(e.target.value))}
              />
            </div>

            {/* Enchanté par */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Enchanté par</span>
                <span className="label-text-alt text-info font-medium">
                  Actuel : {artefacts?.enchantedBy || "—"}
                </span>
              </label>
              <input
                type="text"
                placeholder="Nom de l'enchanteur (optionnel)"
                className="input input-bordered input-success w-full"
                defaultValue={artefacts?.enchantedBy || ""}
                onChange={(e) => setEnchantedBy(e.target.value)}
              />
            </div>

            {/* Bouton */}
            <div className="mt-10 flex justify-center">
              <button
                className="btn btn-info btn-lg w-72 shadow-lg hover:scale-105 transition-transform"
                onClick={handleEditBtn}
              >
                Enregistrer les modifications
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Edit;
