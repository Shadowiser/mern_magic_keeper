import { Link } from "react-router-dom";

// ArtefactCard.jsx
function ArtefactCard({ artefact }) {
  // artefact = { name, type, rarity, power, enchantedBy, description }

  return (
    <div className="card bg-base-100 shadow-xl border border-base-300 hover:shadow-2xl transition-shadow duration-300 max-w-sm">
      {/* Badge de rareté */}
      <div
        className={`badge badge-lg absolute right-3 top-3 
        ${
          artefact.rarity === "Légendaire"
            ? "badge-warning"
            : artefact.rarity === "Épique"
            ? "badge-secondary"
            : artefact.rarity === "Rare"
            ? "badge-info"
            : artefact.rarity === "Peu commun"
            ? "badge-success"
            : "badge-neutral"
        } selection:bg-info selection:text-neutral-content`}
      >
        {artefact.rarity}
      </div>

      <div className="card-body p-6 my-3">
        <h2 className="card-title text-2xl font-bold text-primary">
          {artefact.name}
        </h2>

        <div className="mt-2 space-y-2 text-base-content/80">
          <p className="flex items-center gap-2">
            <span className="font-semibold">Type :</span>
            {artefact.type}
          </p>

          <p className="flex items-center gap-2">
            <span className="font-semibold">Enchanteur :</span>
            {artefact.enchantedBy || "Inconnu"}
          </p>

          <p className="flex items-center gap-2">
            <span className="font-semibold">Puissance :</span>
            <span className="text-accent font-bold">{artefact.power}</span>
          </p>
        </div>

        {/* Description -- tronquée */}
        {artefact.description && (
          <p className="mt-4 text-sm opacity-75 line-clamp-3">
            {artefact.description}
          </p>
        )}
      </div>

      {/*Les display routes details,edit,delete*/}
      <div className="card-actions justify-end px-6 pb-6">
        <Link
          to={`/artefacts/details/${artefact._id}`}
          className="btn btn-sm btn-outline btn-info"
        >
          Détails
        </Link>

        <Link
          to={`/artefacts/edit/${artefact._id}`}
          className="btn btn-sm btn-outline btn-success"
        >
          Modifier
        </Link>

        <Link
          to={`/artefacts/delete/${artefact._id}`}
          className="btn btn-sm btn-outline btn-error"
        >
          Supprimer
        </Link>
      </div>
    </div>
  );
}

export default ArtefactCard;
