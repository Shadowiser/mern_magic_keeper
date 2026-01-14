// components/CreateBtn.jsx
import { CirclePlus, StepBackIcon, X } from "lucide-react";
import { Link } from "react-router-dom";

export default function Backbtn({ active, setActive }) {
  return (
    <div
      className={`
        fixed bottom-8 right-8 z-50
        transition-all duration-400 ease-out
        ${active ? "scale-105" : "hover:scale-110 active:scale-95"}
      `}
    >
      {active ? (
        // Ouverture
        <div
          className="
            flex flex-col sm:flex-row gap-4 p-6
            bg-linear-to-br from-slate-950/85 via-black/90 to-slate-900/85
            backdrop-blur-xl rounded-2xl
            border border-primary/30 border-t-primary/50
            shadow-2xl shadow-black/60
            ring-1 ring-primary/20
          "
        >
          <Link
            to="/"
            onClick={() => setActive()}
            className="
              btn btn-success
              flex items-center gap-2 px-6 py-3
              text-neutral-content font-cinzel font-bold
              border-none shadow-lg
              transition-all duration-300
            "
          >
            <StepBackIcon size={20} />
            Retourner à l'acceuil
          </Link>

          <button
            onClick={setActive}
            className="
              btn btn-info
              flex items-center gap-2 px-6 py-3
              text-neutral-content font-cinzel font-bold
              border-none shadow-lg
              transition-all duration-300
            "
          >
            <X size={20} />
            Fermer
          </button>
        </div>
      ) : (
        // Fermeture par bouton
        <button
          onClick={setActive}
          className="
            btn btn-primary btn-circle w-16 h-16
            
            hover:from-primary/90 hover:to-secondary/90
            shadow-2xl shadow-primary/40
            border-none ring-1 ring-primary/30
            transition-all duration-300
          "
          aria-label="Ouvrir menu création"
        >
          <CirclePlus size={32} strokeWidth={2.2} />
        </button>
      )}
    </div>
  );
}
