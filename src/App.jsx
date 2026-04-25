import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";

const mensaje = `Sé que este nuevo camino que comienzas es importante para ti...

Aunque la distancia nos vaya a separar, quiero que sepas que siempre voy a estar contigo.

Me llena de orgullo verte crecer y luchar por tus sueños.

No importa el tiempo ni los kilómetros…
Yo te voy a esperar.
O posiblemente me valla para allá para estar contigo y comenzar una nueva aventura juntos
luchar por nuestros sueños, apoyarnos mutuamente, salir adelante juntos y ver crecer nuestro amor
y nuestra relacion sin importar las dificultades que se presenten.

Te amo y te amo mucho mi chikis trikis 💛`;

const imagenes = ["/foto1.jpeg", 
                  "/foto2.jpeg", 
                  "/foto3.jpeg", 
                  "/foto4.jpeg",
                  "/foto5.jpeg",
                  "/foto6.jpeg",
                  "/foto7.jpeg",
                  "/foto8.jpeg",
                  "/foto9.jpeg",
                  "/foto10.jpeg",
                  "/foto11.jpeg",
                  "/foto12.jpeg",
                  "/foto13.jpeg"];

function App() {
  const [mostrarCarta, setMostrarCarta] = useState(false);
  const [texto, setTexto] = useState("");
  const [indexTexto, setIndexTexto] = useState(0);
  const [indexImg, setIndexImg] = useState(0);

  const audioRef = useRef(null);

  // 🎵 Música
  const reproducirMusica = () => {
    if (audioRef.current) {
      audioRef.current.volume = 0.4;
      audioRef.current.play();
    }
  };

  // ✍️ Máquina de escribir
  useEffect(() => {
    if (mostrarCarta && indexTexto < mensaje.length) {
      const timeout = setTimeout(() => {
        setTexto((prev) => prev + mensaje[indexTexto]);
        setIndexTexto(indexTexto + 1);
      }, 35);
      return () => clearTimeout(timeout);
    }
  }, [indexTexto, mostrarCarta]);

  // 🎞️ Carrusel automático
  useEffect(() => {
    const interval = setInterval(() => {
      setIndexImg((prev) => (prev + 1) % imagenes.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen text-white flex flex-col items-center justify-center px-6 relative overflow-hidden">

      {/* 🌈 FONDO ANIMADO */}
      <div className="absolute inset-0 -z-10 animate-gradient bg-gradient-to-br from-black via-purple-900 to-black"></div>

      {/* 💡 LUCES */}
      <div className="absolute w-[500px] h-[500px] bg-blue-500/10 blur-[120px] rounded-full top-[-100px] left-[-100px]" />
      <div className="absolute w-[400px] h-[400px] bg-amber-400/10 blur-[120px] rounded-full bottom-[-100px] right-[-100px]" />

      {/* ❤️ CORAZONES */}
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ y: 500, opacity: 0 }}
          animate={{ y: -100, opacity: 1 }}
          transition={{
            duration: 6,
            repeat: Infinity,
            delay: i * 0.4,
          }}
          className="absolute text-pink-400/30 text-xl"
          style={{ left: `${Math.random() * 100}%` }}
        >
          ❤️
        </motion.div>
      ))}

      {/* 🎵 AUDIO */}
      <audio ref={audioRef} loop>
        <source src="/audio.mp3" type="audio/mpeg" />
      </audio>

      {/* HERO */}
      {!mostrarCarta && (
        <div className="text-center">

          <motion.h1
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-light mb-6"
          >
            Aunque vayas a estar lejos…
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-gray-400 mb-10"
          >
            siempre estarás conmigo ❤️
          </motion.p>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              setMostrarCarta(true);
              reproducirMusica();
            }}
            className="border border-amber-500 text-amber-300 px-10 py-3 rounded-full hover:bg-amber-400 hover:text-black transition-all duration-300"
          >
            Ábrelo 💌
          </motion.button>

        </div>
      )}

      {/* CARTA */}
      {mostrarCarta && (
        <div className="flex flex-col items-center">

          {/* 💎 CARTA */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/5 border border-white/10 backdrop-blur-xl p-10 rounded-3xl shadow-xl max-w-2xl"
          >
            <h2 className="text-3xl font-light text-amber-300 mb-6">
              Para ti
            </h2>

            <p className="text-gray-300 leading-relaxed whitespace-pre-line text-lg">
              {texto}
            </p>
          </motion.div>

          {/* 🎞️ CARRUSEL */}
          <div className="w-full max-w-2xl mt-14">

            <div className="bg-white/5 border border-white/10 rounded-3xl p-4 backdrop-blur-xl shadow-xl">

              <motion.img
                key={indexImg}
                src={imagenes[indexImg]}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
                className="w-full h-[400px] object-contain rounded-2xl bg-black"
              />

            </div>

            {/* indicadores */}
            <div className="flex justify-center mt-4 gap-2">
              {imagenes.map((_, i) => (
                <div
                  key={i}
                  className={`h-1 rounded-full transition-all duration-300 ${
                    i === indexImg
                      ? "w-8 bg-amber-400"
                      : "w-3 bg-white/20"
                  }`}
                />
              ))}
            </div>

          </div>

          {/* 💬 FINAL */}
          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3 }}
            className="text-3xl mt-12 text-center text-amber-300"
          >
            Te voy a esperar… 💛
          </motion.h2>

        </div>
      )}
    </div>
  );
}

export default App;
