import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import DotGrid from "../components/Dot";
import axios from "axios";
import ArtefactCard from "../components/ArtefactCard";
import CreateBtn from "../components/CreateBtn";
import Loader from "../components/Loarder";
import Delete from "./Delete";
const Home = () => {
  const [artefacts, setArtefacts] = useState([]);
  const [active, setActive] = useState(false);
  const [loading, setLoading] = useState(true);

  const handleBtn = () => {
    active ? setActive(false) : setActive(true);
  };

  useEffect(() => {
    toast.success("Bienvenue à Alexia Garden");
    async function displayArtefacts() {
      try {
        const response = await axios.get("http://localhost:5555/artefacts");
        setArtefacts(response.data);
        console.log(artefacts);
        setLoading(false);
      } catch (e) {
        console.log(e.message);
      }
    }
    displayArtefacts();
  }, []);
  return (
    <div style={{ width: "100%", position: "relative" }}>
      <CreateBtn active={active} setActive={handleBtn} />
      <DotGrid
        baseColor="#070d08"
        activeColor="#07460b"
        className="absolute -z-5 hidden sm:block h-full"
        dotSize={5}
      />
      <div className="flex flex-col justify-center font-snowburst items-center selection:bg-primary selection:text-neutral">
        <h1 className="text-[min(5vw,60px)] text-center my-4 font-bold">
          Bonjour bienvenue dans le jardin d'aléxia
        </h1>
        <p className="text-[min(4vw,40px)] font-cinzel text-center text-secondary">
          Ici nous recensons les{" "}
          <span className="font-bold text-info">artéfacts</span> les plus
          dangeureux du royaume.
        </p>
      </div>
      <h2 className="text-center my-5 font-snowburst text-3xl font-bold underline underline-offset-5">
        Voici toute notre collection d'artéfact :
      </h2>

      {loading ? (
        <div className="flex justify-center items-center my-15">
          <Loader />
        </div>
      ) : (
        ""
      )}
      {/* La div de display des artefacts */}
      <div className=" my-5 grid place-items-center grid-cols-1  md:grid-cols-3 gap-y-3">
        {artefacts.map((artefact) => (
          <div key={artefact._id}>
            <ArtefactCard artefact={artefact} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
