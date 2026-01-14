import React, { useEffect, useState } from "react";
import Loader from "../components/Loarder";
import axios from "axios";
import { useParams } from "react-router-dom";
import Backbtn from "../components/Backbtn";
import DotGrid from "../components/Dot";

const ShowDetails = () => {
  const { id } = useParams();
  const [artefacts, setArtefacts] = useState({});
  const [loading, setLoading] = useState(true);
  const [active, setActive] = useState(false);
  const handleBtn = () => {
    active ? setActive(false) : setActive(true);
  };

  useEffect(() => {
    const fetchArtefacts = async () => {
      try {
        const response = await axios.get(
          `http://localhost:5555/artefacts/${id}`
        );
        setArtefacts(response.data);
        setLoading(false);
      } catch (e) {
        console.error(e.message);
      }
    };
    fetchArtefacts();
  }, [id]);

  return (
    <div>
      <Backbtn active={active} setActive={handleBtn} />
      <DotGrid
        baseColor="#070d08"
        activeColor="#07460b"
        className="absolute -z-5 hidden sm:block h-210"
        dotSize={5}
      />
      <div>
        {" "}
        {loading ? (
          <div className=" mt-50 flex justify-center items-center">
            <Loader />
          </div>
        ) : (
          <div className="container mx-auto max-w-4xl px-6 py-10">
            {/* Titre principal avec ID */}
            <h1 className="font-cinzel text-4xl md:text-5xl font-bold text-center mb-2 text-primary">
              {artefacts.name || "Artefact sans nom"}
            </h1>

            <p className="text-center text-base-content/60 mb-10">
              Artefact numéro • {artefacts._id}
            </p>

            <div className="grid md:grid-cols-2 gap-10">
              {/* Colonne gauche - Infos principales */}
              <div className="space-y-8">
                <div className="stats shadow bg-base-200 w-full">
                  <div className="stat place-items-center">
                    <div className="stat-title">Type</div>
                    <div className="stat-value text-primary">
                      {artefacts.type}
                    </div>
                  </div>
                  <div className="stat place-items-center">
                    <div className="stat-title">Rareté</div>
                    <div
                      className={`stat-value badge badge-lg ${
                        artefacts.rarity === "Légendaire"
                          ? "badge-warning"
                          : artefacts.rarity === "Épique"
                          ? "badge-secondary"
                          : artefacts.rarity === "Rare"
                          ? "badge-info"
                          : artefacts.rarity === "Peu commun"
                          ? "badge-success"
                          : "badge-neutral"
                      }`}
                    >
                      {artefacts.rarity}
                    </div>
                  </div>
                </div>

                <div className="card bg-base-100 shadow-xl border border-base-300">
                  <div className="card-body">
                    <h3 className="card-title text-2xl text-accent">
                      Puissance
                    </h3>
                    <div className="text-5xl font-bold text-accent">
                      {artefacts.power}
                      <span className="text-2xl opacity-70">/1000</span>
                    </div>
                  </div>
                </div>

                <div className="text-lg">
                  <span className="font-semibold block mb-2">
                    Enchanté par :
                  </span>
                  <span className="badge badge-outline badge-lg badge-ghost text-lg px-6 py-4">
                    {artefacts.enchantedBy || "Inconnu"}
                  </span>
                </div>
              </div>

              {/* Colonne droite - Description */}
              <div className="card bg-base-100 shadow-2xl border border-base-300 h-full">
                <div className="card-body">
                  <h2 className="card-title text-2xl mb-4 text-info">
                    Description
                  </h2>
                  <p className="text-lg leading-relaxed whitespace-pre-wrap">
                    {artefacts.description ||
                      "Aucune description disponible pour cet artefact..."}
                  </p>
                </div>
              </div>
            </div>

            {/* Petit footer sympa */}
            <div className="text-center mt-12 opacity-60 text-sm">
              Découvert • {artefacts.createdAt}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ShowDetails;
