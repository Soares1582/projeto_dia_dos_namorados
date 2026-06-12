import { useEffect, useState } from "react";

// Cria uma data artificial para que o contador
// comece em 1 ano, 5 meses e 8 dias
const createRelationshipStart = () => {
  const d = new Date();

  d.setFullYear(d.getFullYear() - 1);
  d.setMonth(d.getMonth() - 5);
  d.setDate(d.getDate() - 8);

  return d;
};

const DEFAULT_START = createRelationshipStart();

const diffParts = (start) => {
  const now = new Date();

  let years = now.getFullYear() - start.getFullYear();
  let months = now.getMonth() - start.getMonth();
  let days = now.getDate() - start.getDate();

  let hours = now.getHours() - start.getHours();
  let minutes = now.getMinutes() - start.getMinutes();
  let seconds = now.getSeconds() - start.getSeconds();

  if (seconds < 0) {
    seconds += 60;
    minutes--;
  }

  if (minutes < 0) {
    minutes += 60;
    hours--;
  }

  if (hours < 0) {
    hours += 24;
    days--;
  }

  if (days < 0) {
    const prevMonth = new Date(
      now.getFullYear(),
      now.getMonth(),
      0
    );

    days += prevMonth.getDate();
    months--;
  }

  if (months < 0) {
    months += 12;
    years--;
  }

  const totalDays = Math.floor(
    (now - start) / (1000 * 60 * 60 * 24)
  );

  return {
    years,
    months,
    days,
    hours,
    minutes,
    seconds,
    totalDays,
  };
};

export default function TimeCounter() {
  const [time, setTime] = useState(() =>
    diffParts(DEFAULT_START)
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(diffParts(DEFAULT_START));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const Cell = ({ value, label }) => (
    <div className="bg-white/80 backdrop-blur-md rounded-2xl px-5 py-6 shadow-xl border border-pink-200 text-center">
      <div className="text-4xl md:text-5xl font-bold text-pink-600">
        {String(value).padStart(2, "0")}
      </div>

      <div className="mt-2 text-xs uppercase tracking-[0.25em] text-gray-600">
        {label}
      </div>
    </div>
  );

  return (
    <div className="max-w-5xl mx-auto px-4">

      <div className="text-center mb-8">
        <h2 className="text-3xl md:text-4xl text-pink-500 font-semibold">
          Nosso tempo juntos ❤️
        </h2>

        <p className="mt-3 text-gray-600 italic">
          Cada segundo ao seu lado faz minha vida mais bonita.
        </p>
      </div>

      <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
        <Cell value={time.years} label="Anos" />
        <Cell value={time.months} label="Meses" />
        <Cell value={time.days} label="Dias" />
        <Cell value={time.hours} label="Horas" />
        <Cell value={time.minutes} label="Minutos" />
        <Cell value={time.seconds} label="Segundos" />
      </div>

      <div className="text-center mt-8">
        <p className="text-pink-500 text-xl font-medium">
          Há {time.years} ano{time.years !== 1 ? "s" : ""},{" "}
          {time.months} meses e {time.days} dias
          construindo nossa história.
        </p>

        <p className="mt-3 text-gray-500 italic">
          E eu ainda me apaixono por você um pouquinho mais todos os dias. 💖
        </p>
      </div>
    </div>
  );
}