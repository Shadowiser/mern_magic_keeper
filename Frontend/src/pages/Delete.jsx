import axios from "axios";
import { Trash } from "lucide-react";
import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

const Delete = () => {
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
  const handleDelete = async () => {
    try {
      axios.delete(`http://localhost:5555/artefacts/${id}`);
      navigate("/");
    } catch (e) {
      console.error(e.message);
    }
  };
  return (
    <div className="min-h-screen flex">
      <div className="flex flex-col justify-center items-center w-full flex-1">
        <h1 className="my-5 font-cinzel text-2xl text-center sm:text-3xl">
          Voulez vous supprimez l'artefact{" "}
          <span className="font-bold text-warning">{artefacts.name} ?</span>
        </h1>
        <div className="flex justify-center items-center gap-5">
          <Link to={"/"} className="btn btn-info">
            Non,fermer
          </Link>
          <button
            onClick={handleDelete}
            className=" btn btn-error text-neutral-content flex justify-center items-center gap-2"
          >
            Oui,supprimer <Trash size={14} />{" "}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Delete;
