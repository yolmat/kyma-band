// app/page.js
"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import allBand from '@/public/bg-allBand.png'
import { member1, member2, member3, member4, member5, member6, member7, member8, member9, member10, member11 } from "./imagensImports";
import { YouTubeIcon, InstagramIcon, WhatsAppIcon } from "./iconsImports"
import Image from "next/image";
import Link from "next/link";

const members = [
  {
    name: "Sofia",
    role: "Vocal",
    favorites: "Hillsong, Oficina G3",
    church: "IEQ Dionisia",
    image: member1,
  },
  {
    name: "Rafaela",
    role: "Violonista",
    favorites: "Hillsong, Oficina G3",
    church: "IEQ Dionisia",
    image: member2,
  },
  {
    name: "Gustavo",
    role: "Lider | Guitarrista",
    favorites: "Hillsong, Oficina G3",
    church: "IEQ Carolina",
    image: member3,
  },
  {
    name: "Mariana",
    role: "Vocal | Tecladista",
    favorites: "Hillsong, Oficina G3",
    church: "IEQ Dionisia",
    image: member4,
  },
  {
    name: "Mateus",
    role: "Guitarrista",
    favorites: "Hillsong, Oficina G3",
    church: "IEQ Dionisia",
    image: member5,
  },
  {
    name: "Andre",
    role: "Baixista",
    favorites: "Hillsong, Oficina G3",
    church: "IEQ Dionisia",
    image: member6,
  },
  {
    name: "Matheus",
    role: "Guitarrista",
    favorites: "Hillsong, Oficina G3",
    church: "IEQ Dionisia",
    image: member7,
  },
  {
    name: "Ana",
    role: "Tecladista",
    favorites: "Hillsong, Oficina G3",
    church: "IEQ Carolina",
    image: member8,
  },
  {
    name: "Madu",
    role: "Vocal",
    favorites: "Hillsong, Oficina G3",
    church: "IEQ Dionisia",
    image: member9,
  },
  {
    name: "Julia",
    role: "Vocal | Tecladista",
    favorites: "Hillsong, Oficina G3",
    church: "IEQ Dionisia",
    image: member10,
  },
  {
    name: "Alef",
    role: "Baterista",
    favorites: "Hillsong, Oficina G3",
    church: "IEQ Dionisia",
    image: member11,
  },
];

const agenda = [
  { date: "09/05", place: "IEQ Dionisia", event: 'Regional de Jovens - Região 502', time: "16:30" },
  { date: "30/05", place: "IEQ Dionisia", event: 'Culto Kyma', time: "19:00" },
];

export default function Home() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % members.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";

    const handleClick = (e) => {
      const target = e.target.closest("a[href^='#']");
      if (!target) return;

      const id = target.getAttribute("href").replace("#", "");
      const element = document.getElementById(id);
      const header = document.querySelector("header");

      if (!element || !header) return;

      e.preventDefault();

      const offset = header.offsetHeight;

      window.scrollTo({
        top: element.offsetTop - offset,
        behavior: "smooth",
      });
    };

    document.addEventListener("click", handleClick);

    return () => {
      document.documentElement.style.scrollBehavior = "auto";
      document.removeEventListener("click", handleClick);
    };
  }, []);

  return (
    <main className="bg-[rgba(255, 255, 255, 1)] text-[rgba(0, 0, 0, 1)] overflow-x-hidden">
      {/* HEADER */}
      <header className="fixed top-0 w-full bg-[rgba(245, 245, 245, 1)] border-b border-[rgba(220, 220, 220, 1)] z-50">
        <nav className="flex flex-wrap justify-center gap-4 md:gap-6 p-3 md:p-4 text-xs md:text-sm font-medium">
          <a href="#home">Home</a>
          <a href="#members">Membros</a>
          <a href="#agenda">Agenda</a>
          <a href="#social">Redes</a>
        </nav>
      </header>

      {/* HOME */}
      <section
        id="home"
        className="h-screen flex items-center justify-center relative bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(13,13,13,0.45), rgba(13,13,13,0.65)), url(${allBand.src})`,
        }}      >
        <div className="absolute inset-0 bg-gradient-to-t from-white/10 via-white/30 to-transparent" />
        <motion.h1
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-widest text-center text-[rgba(255,255,255,1)]"
        >
          KYMA BAND
        </motion.h1>
      </section>

      {/* MEMBERS */}
      <section id="members" className="min-h-screen flex flex-col items-center px-4 md:px-10 py-16 gap-10">
        <div className="text-2xl md:text3xl font-bold">

          <motion.h1
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-3xl font-bold"
          >
            Membros
          </motion.h1>
        </div>

        <div className="flex flex-col md:flex-row gap-6 md:gap-10 w-full items-center">
          <AnimatePresence mode="wait">
            <motion.div
              className="w-full md:w-[70%] relative"
              key={index}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
            >
              <Image
                src={members[index].image}
                className="w-full rounded-2xl"
                alt={`Imagem da Membro ${members.name}`}
              />
            </motion.div>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="w-full md:w-[30%] text-center md:text-left flex flex-col"
            >
              <h2 className="text-4xl mb-5">{members[index].name}</h2>
              <div className="flex gap-2">
                <p className="font-bold">Função:</p>
                <p>{members[index].role}</p>
              </div>
              <div className="flex gap-2">
                <p className="font-bold">Bandas Favoritas:</p>
                <p>{members[index].favorites}</p>
              </div>
              <div className="flex gap-2">
                <p className="font-bold">Igreja:</p>
                <p>{members[index].church}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* DIVIDER */}
      <div className="w-screen h-px bg-[rgba(220,220,220,1)]" />

      {/* AGENDA */}
      <section id="agenda" className="px-4 md:px-10 py-16 flex flex-col items-center gap-10">
        <div className="font-bold text-center">
          <motion.h1
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-widest text-center text-[rgba(255,255,255,1)]"
          >
            Agenda
          </motion.h1>
        </div>

        <div className="w-full max-w-4xl">
          {/* Header (tabela transparente) */}
          <div className="grid grid-cols-4 text-sm uppercase tracking-wider text-[rgba(120,120,120,1)] pb-2 border-b border-[rgba(224, 224, 224, 1)]">
            <span>Data</span>
            <span>Local</span>
            <span>Evento</span>
            <span className="text-right">Horário</span>
          </div>

          {/* Linhas */}
          {agenda.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="grid grid-cols-4 py-4 border-b border-[rgba(224, 224, 224, 1)] hover:bg-[rgba(0,0,0,0.02)] transition-colors"
            >
              <span>{item.date}</span>
              <span>{item.place}</span>
              <span>{item.event}</span>
              <span className="text-right">{item.time}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* DIVIDER */}
      <div className="w-screen h-px bg-[rgba(220,220,220,1)]" />

      {/* SOCIAL */}
      <section id="social" className="flex flex-col items-center justify-center gap-6 py-16">
        <div className="flex flex-col md:flex-row gap-6 md:gap-10 text-sm md:text-base">
          <motion.div className="flex gap-2" whileHover={{ scale: 1.1 }}>
            <InstagramIcon />
            <Link target="_blank" href="https://www.instagram.com/triakyma/">Instagram</Link>
          </motion.div>

          <motion.div className="flex gap-2" whileHover={{ scale: 1.1 }}>
            <YouTubeIcon />
            <Link target="_blank" href="https://www.youtube.com/@triaKYMA">Youtube</Link>
          </motion.div>

          <motion.div className="flex gap-2" whileHover={{ scale: 1.1 }}>
            <WhatsAppIcon />
            <Link target="_blank" href="https://api.whatsapp.com/send?phone=+5511944593068&text=Olá%C3%A1%2C%0AGostaria%20de%20saber%20mais%20sobre%20á%20banda%20da%20Kyma">Whastapp</Link>
          </motion.div>
        </div>
      </section>
    </main >
  );
}
