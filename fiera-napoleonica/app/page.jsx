"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import "./globals.css";

export default function LocandinaFiera() {
  // === Countdown to 14 November 2025 (local time) ===
  const target = new Date(2025, 10, 14, 0, 0, 0); // months are 0-indexed: 10 = November
  const [diff, setDiff] = useState(() => Math.max(0, target.getTime() - Date.now()));

  useEffect(() => {
    const id = setInterval(() => {
      setDiff(Math.max(0, target.getTime() - Date.now()));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const toParts = (ms) => {
    const s = Math.floor(ms / 1000);
    const days = Math.floor(s / 86400);
    const hours = Math.floor((s % 86400) / 3600);
    const minutes = Math.floor((s % 3600) / 60);
    const seconds = s % 60;
    const pad = (n) => String(n).padStart(2, "0");
    return { days, hours: pad(hours), minutes: pad(minutes), seconds: pad(seconds) };
  };
  const { days, hours, minutes, seconds } = toParts(diff);

  // Dati eventi
  const eventi = [
    { data: "Venerdì 14 Novembre", titolo: "Mistral for AIL", icona: "🎶" },
    { data: "Sabato 15 Novembre", titolo: "Presentazione libro + inaugurazione mostra di pittura", icona: "📖" },
    { data: "Sabato 15 Novembre", titolo: "Verticale dei vini – Palazzo Balocco", icona: "🍷" },
    { data: "Domenica 16 Novembre", titolo: "Premiazione agricoltori – Giornata fedeltà alla terra", icona: "🌾" },
    { data: "Domenica 16 Novembre", titolo: "Giochi da tavola per ragazzi + gara a scala quaranta", icona: "🎲" },
    { data: "Giovedì 20 Novembre", titolo: "Playadies con Luca Giachino – La nascita della nostra fiera", icona: "🎭" },
    { data: "Venerdì 21 Novembre", titolo: "Sonia De Castelli + Serata fritto misto", icona: "🎤" },
    { data: "Sabato 22 Novembre", titolo: "Napoleone d’oro + Serata bollito", icona: "🏅" },
    { data: "Domenica 23 Novembre", titolo: "Grande Fiera: Orto Slow Food, sbandieratori, gruppi storici, musica itinerante", icona: "🏛️" },
  ];

  // Varianti framer-motion per ingresso a scroll
  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <div className="min-h-screen text-white">
      {/* COUNTDOWN STRIP */}
      <div className="w-full bg-yellow-400 text-[#0b1840]">
        <div className="max-w-5xl mx-auto px-4 py-2 text-center font-semibold tracking-wide">
          {diff > 0 ? (
            <span aria-live="polite" aria-label="Countdown alla fiera">
              Mancano <span className="tabular-nums">{days}</span> giorni ·
              <span className="tabular-nums"> {hours}</span>:
              <span className="tabular-nums">{minutes}</span>:
              <span className="tabular-nums">{seconds}</span> alla Fiera (14 novembre)
            </span>
          ) : (
            <span>È il giorno della Fiera! Benvenuti a Narzole</span>
          )}
        </div>
      </div>

      {/* Contenuto */}
      <div className="px-6 py-8 bg-gradient-to-b from-[#0b1840] to-[#111827]">
        {/* Header */}
        <header className="max-w-4xl mx-auto mb-8">
          <div className="relative flex items-center justify-center">
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center text-yellow-400"
            >
              <span className="block text-4xl font-bold leading-tight">Fiera Napoleonica,</span>
              <span className="block text-3xl italic">Narzole</span>
            </motion.h1>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-center text-gray-300 mt-2"
          >
            Tradizione, gusto e storia
          </motion.p>
        </header>

        {/* Timeline / Lista eventi con animazioni a scroll e glow on hover */}
        <main className="max-w-3xl mx-auto grid gap-4">
          {eventi.map((e, i) => (
            <motion.div
              key={`${e.data}-${i}`}
              variants={itemVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              className="group rounded-2xl border border-yellow-500/70 bg-white/10 backdrop-blur p-4 flex items-start gap-4 shadow-lg transition-transform duration-300 hover:-translate-y-1 hover:shadow-yellow-400/30 hover:shadow-2xl"
            >
              <div className="text-2xl leading-none select-none transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_12px_rgba(250,204,21,0.65)]" aria-hidden>
                {e.icona}
              </div>
              <div className="transition-colors duration-300">
                <p className="text-sm tracking-wide text-yellow-300 font-semibold group-hover:text-yellow-200">
                  {e.data}
                </p>
                <p className="text-white text-lg group-hover:text-white/90">{e.titolo}</p>
              </div>
            </motion.div>
          ))}
        </main>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mt-10"
        >
          <p className="text-gray-300 italic">“Narzole vi aspetta per rivivere storia, gusto e tradizione”</p>
        </motion.footer>
      </div>
    </div>
  );
}
