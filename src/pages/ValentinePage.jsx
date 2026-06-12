import FallingHearts from "../components/FallingHearts";
import TimeCounter from "../components/TimeCounter";
import SurpriseButton from "../components/SurpriseButton";

const photos = [
  "/img/foto-1.jpeg",
  "/img/foto-2.jpeg",
  "/img/foto-3.jpeg",
  "/img/foto-4.jpeg",
  "/img/foto-5.jpeg",
  "/img/foto-6.jpeg",
  "/img/foto-7.jpeg",
];

export default function ValentinePage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-[#120b0b] via-[#1b1010] to-[#0f0a0a] text-white relative overflow-hidden">

      {/* 💖 CORAÇÕES */}
      <FallingHearts />

      {/* HERO */}
      <section className="text-center py-24 px-6 relative z-10">

        <h1
          className="
            text-5xl md:text-7xl
            font-bold
            bg-gradient-to-r
            from-pink-200
            via-rose-400
            to-red-500
            bg-clip-text
            text-transparent
            drop-shadow-[0_0_25px_rgba(244,114,182,0.35)]
          "
        >
          Feliz Dia dos Namorados
        </h1>

        <p className="mt-6 text-rose-100 italic text-lg">
          Um pequeno pedaço da internet feito para guardar
          o tamanho do meu amor por você ❤️
        </p>

        <p
          className="
            mt-8
            text-4xl
            font-semibold
            bg-gradient-to-r
            from-pink-200
            via-rose-300
            to-red-300
            bg-clip-text
            text-transparent
          "
        >
          Para Elaine
        </p>

      </section>

      {/* CONTADOR */}
      <section className="py-10 relative z-10">
        <TimeCounter />
      </section>

      {/* CARTA */}
      <section className="px-6 py-16 max-w-3xl mx-auto relative z-10">

        <div
          className="
            bg-white/10
            border border-pink-500/20
            rounded-3xl
            p-8 md:p-10
            backdrop-blur-xl
            shadow-[0_0_40px_rgba(255,105,180,0.12)]
          "
        >

          <h2
            className="
              text-3xl
              font-semibold
              mb-6
              bg-gradient-to-r
              from-pink-200
              via-rose-300
              to-red-400
              bg-clip-text
              text-transparent
            "
          >
            Minha carta 💌
          </h2>

          <div className="space-y-5 text-gray-200 leading-relaxed text-lg">

            <p>
              Eu não sei explicar exatamente o que aconteceu,
              mas tudo ficou diferente depois que você entrou
              na minha vida.
            </p>

            <p>
              Os dias ficaram mais leves, os sorrisos mais sinceros
              e os momentos mais especiais.
            </p>

            <p>
              Você se tornou meu lugar favorito, meu abraço favorito,
              minha companhia favorita.
            </p>

            <p>
              E entre todas as coisas bonitas que já vivi,
              ter encontrado você é a que mais agradeço.
            </p>

            <p className="text-pink-300 font-medium text-xl">
              Te amar virou a parte mais bonita da minha vida. ❤️
            </p>

          </div>

        </div>

      </section>

      {/* GALERIA */}
      <section className="px-6 pb-24 relative z-10">

        <h2
          className="
            text-center
            text-4xl
            font-semibold
            mb-12
            bg-gradient-to-r
            from-pink-200
            via-rose-300
            to-red-400
            bg-clip-text
            text-transparent
          "
        >
          Nossas memórias
        </h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

          {photos.map((img, i) => (
            <div
              key={i}
              className="
                overflow-hidden
                rounded-2xl
                border border-pink-500/20
                bg-white/5
                backdrop-blur-sm
                transition-all
                duration-500
                hover:scale-105
                hover:shadow-[0_0_35px_rgba(255,105,180,0.2)]
              "
            >
              <img
                src={img}
                alt={`Memória ${i + 1}`}
                className={`w-full h-72 object-cover ${
                  i === 0 ? "object-top" : "object-center"
                }`}
              />
            </div>
          ))}

        </div>

      </section>

      {/* SURPRESA */}
      <section className="text-center pb-28 relative z-10">

        <h2
          className="
            text-3xl
            font-semibold
            mb-6
            bg-gradient-to-r
            from-pink-200
            via-rose-300
            to-red-400
            bg-clip-text
            text-transparent
          "
        >
          Uma surpresa para você 💖
        </h2>

        <p className="text-gray-300 mb-8 italic">
          Existe uma mensagem escondida esperando por você...
        </p>

        <SurpriseButton />

      </section>

      {/* FOOTER */}
      <footer className="text-center pb-12 relative z-10">

        <p className="text-pink-300 text-2xl font-light">
          Allan ❤️ Elaine
        </p>

        <p className="text-gray-500 mt-2 text-sm">
          Para sempre, um dia de cada vez.
        </p>

      </footer>

    </main>
  );
}
