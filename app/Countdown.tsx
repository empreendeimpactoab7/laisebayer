"use client";

import { useEffect, useState } from "react";

// Lançamento: 7 dias após a publicação (5/12/2026, 18h, horário de Brasília)
const LAUNCH_DATE = new Date("2026-12-05T18:00:00-03:00").getTime();

function pad(n: number) {
  return String(n).padStart(2, "0");
}

export default function Countdown() {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const remaining = now === null ? null : Math.max(0, LAUNCH_DATE - now);

  if (remaining === 0) {
    return <p className="launched">Estamos lançando em instantes.</p>;
  }

  const total = remaining ?? 0;
  const days = Math.floor(total / 86_400_000);
  const hours = Math.floor((total % 86_400_000) / 3_600_000);
  const minutes = Math.floor((total % 3_600_000) / 60_000);
  const seconds = Math.floor((total % 60_000) / 1000);

  const units = [
    { label: "dias", value: pad(days) },
    { label: "horas", value: pad(hours) },
    { label: "min", value: pad(minutes) },
    { label: "seg", value: pad(seconds) },
  ];

  return (
    <div
      className="countdown"
      role="timer"
      aria-label="Contagem regressiva para o lançamento do site"
    >
      {units.map((u) => (
        <div className="unit" key={u.label}>
          <span className="value">{remaining === null ? "--" : u.value}</span>
          <span className="label">{u.label}</span>
        </div>
      ))}
    </div>
  );
}
