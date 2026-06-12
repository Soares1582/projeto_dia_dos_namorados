import { useState } from "react";

export default function SurpriseButton() {
  const [open, setOpen] = useState(false);

  return (
    <div className="text-center">
      <button
        onClick={() => setOpen(!open)}
        className="px-6 py-3 bg-[#7A2021] text-white rounded-full shadow-lg hover:scale-105 transition"
      >
        Abrir surpresa 💖
      </button>

      {open && (
        <div className="mt-6 p-6 bg-white/80 backdrop-blur-md border border-[#7A2021]/20 rounded-xl shadow-xl animate-fade-in">
          <p className="text-[#7A2021] font-script text-2xl">
            Você é o meu melhor destino.
          </p>

          <p className="mt-3 text-sm text-[#5C4A42] italic">
            E se eu pudesse te dar o mundo, ainda seria pouco perto do que você significa pra mim.
          </p>
        </div>
      )}
    </div>
  );
}