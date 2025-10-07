import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';

export default function App() {
  useLiquidBackground();

  return (
    <div className="app">
      <header className="navbar">
        <h1 className="logo">
          SZPONT<span>.xyz</span>
        </h1>
        <nav>
          <a href="#about">O nim</a>
          <a href="#projects">Projekty</a>
          <a href="#contact">Kontakt</a>
        </nav>
      </header>

      <main className="hero">
        <motion.h2
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Majkalera – nowa fala Internetu
        </motion.h2>

        <TypeAnimation
          sequence={[
            'Muzyka. Moda. Internet.',
            2000,
            'Nowy trend kultury digital.',
            2000,
            'Szpont vibe 💫',
            2000,
          ]}
          wrapper="h3"
          speed={60}
          repeat={Infinity}
          className="subtitle"
        />

        <motion.div
          className="cta"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
        >
          <button className="btn primary">Odsłuchaj</button>
          <button className="btn ghost">Zobacz więcej</button>
        </motion.div>
      </main>

      <section id="about" className="about">
        <motion.h2
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 50 }}
        >
          Kim jest Majkalera?
        </motion.h2>
        <motion.p
          whileInView={{ opacity: 1 }}
          initial={{ opacity: 0 }}
          transition={{ delay: 0.3 }}
        >
          Twórca, który miesza brzmienia klubowe z uliczną estetyką. Jego styl
          to energia, wizualny chaos i szczerość Internetu.
        </motion.p>
      </section>

      <section id="projects" className="projects">
        {[1, 2, 3].map((n) => (
          <motion.div
            key={n}
            className="project-card"
            whileHover={{ scale: 1.05 }}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: n * 0.2 }}
          >
            <div className="thumb" />
            <h3>Projekt {n}</h3>
            <p>Nowe brzmienie, wizualny glitch i energia sieci.</p>
          </motion.div>
        ))}
      </section>

      <section id="contact" className="contact">
        <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}>
          Kontakt
        </motion.h2>
        <form>
          <input placeholder="Imię" />
          <input placeholder="Email" />
          <textarea placeholder="Wiadomość" />
          <button type="button" className="btn primary">
            Wyślij
          </button>
        </form>
      </section>

      <footer>© {new Date().getFullYear()} szpont.xyz</footer>
    </div>
  );
}

function useLiquidBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = document.createElement('canvas');
    canvas.className = 'liquid-bg';
    document.body.prepend(canvas);
    const ctx = canvas.getContext('2d');

    let w,
      h,
      t = 0;
    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resize);
    resize();

    const loop = () => {
      t += 0.008;
      const gradient = ctx.createLinearGradient(0, 0, w, h);
      gradient.addColorStop(0, `hsl(${180 + 50 * Math.sin(t)}, 80%, 60%)`);
      gradient.addColorStop(1, `hsl(${300 + 50 * Math.cos(t)}, 80%, 60%)`);
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, w, h);
      requestAnimationFrame(loop);
    };
    loop();

    return () => {
      window.removeEventListener('resize', resize);
      canvas.remove();
    };
  }, []);
}
