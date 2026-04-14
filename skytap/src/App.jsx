import { useState, useRef, useEffect } from "react";
import Navbar from "./components/Navbar";

function App() {
  const [miniClouds, setMiniClouds] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [haloColor, setHaloColor] = useState("shadow-blue-300");
  const lastKeyTime = useRef(Date.now());
  const [skyClouds, setSkyClouds] = useState([]);

  // Génère des nuages aléatoires dans le ciel
  useEffect(() => {
    const generateClouds = () => {
      const count = Math.floor(Math.random() * 5) + 4; // entre 4 et 8 nuages
      const clouds = Array.from({ length: count }).map((_, i) => ({
        id: i + Date.now(),
        top: Math.floor(Math.random() * 500) + 50, // position verticale
        size: Math.floor(Math.random() * 60) + 40, // taille
        duration: Math.floor(Math.random() * 30) + 30, // vitesse (30s à 60s)
        delay: Math.floor(Math.random() * 20), // délai
      }));
      setSkyClouds(clouds);
    };

    generateClouds();
    const interval = setInterval(generateClouds, 25000); // régénère toutes les 25s
    return () => clearInterval(interval);
  }, []);

  const handleTyping = () => {
    const now = Date.now();
    const speed = now - lastKeyTime.current;
    lastKeyTime.current = now;

    // Couleur du halo selon vitesse
    if (speed < 150) {
      setHaloColor("shadow-blue-400");
    } else if (speed < 300) {
      setHaloColor("shadow-blue-300");
    } else {
      setHaloColor("shadow-blue-200");
    }

    setIsTyping(true);

    // Mini nuage interactif
    const newCloud = {
      id: Date.now(),
      size: Math.floor(Math.random() * 25) + 20,
      offset: Math.floor(Math.random() * 120) - 60,
    };
    setMiniClouds([...miniClouds, newCloud]);

    setTimeout(() => {
      setMiniClouds((clouds) => clouds.filter((c) => c.id !== newCloud.id));
    }, 3000);

    setTimeout(() => setIsTyping(false), 800);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-200 via-blue-300 to-blue-400 relative overflow-hidden">
      <Navbar />

      {/* Soleil minimaliste */}
      <div className="absolute top-12 left-12 w-24 h-24 bg-yellow-200 rounded-full shadow-lg"></div>

      {/* Nuages principaux aléatoires */}
      <div className="absolute inset-0">
        {skyClouds.map((cloud) => (
          <div
            key={cloud.id}
            className="absolute flex items-center animate-floatCloud"
            style={{
              top: `${cloud.top}px`,
              left: "-200px",
              animationDuration: `${cloud.duration}s`,
              animationDelay: `${cloud.delay}s`,
            }}
          >
            <div
              className="bg-white rounded-full shadow-md"
              style={{ width: cloud.size, height: cloud.size }}
            ></div>
            <div
              className="bg-white rounded-full shadow-md -ml-6"
              style={{ width: cloud.size * 0.8, height: cloud.size * 0.6 }}
            ></div>
          </div>
        ))}
      </div>

      {/* Zone centrale */}
      <main className="flex flex-col items-center justify-center flex-grow relative z-10">
        <h1 className="text-4xl font-semibold text-white mb-4">
          Bienvenue sur SkyTap
        </h1>
        <p className="text-base text-blue-100 mb-6 font-light">
          Tapez le texte ci-dessous aussi vite que possible :
        </p>

        {/* Bulle flottante géante */}
        <div
          className={`relative bg-white/15 backdrop-blur-md rounded-full p-12 w-[800px] border border-white/30 transition-transform duration-500 shadow-2xl ${haloColor} ${
            isTyping ? "scale-105" : "scale-100"
          }`}
        >
          <p className="text-white/90 mb-6 font-light text-center">
            Le ciel est vaste et infini, tapez ces mots pour commencer votre entraînement.
          </p>
          <textarea
            onInput={handleTyping}
            className="w-full h-40 bg-transparent border border-white/40 rounded-lg p-6 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-300"
            placeholder="Commencez à taper ici..."
          ></textarea>

          {/* Mini nuages générés */}
          {miniClouds.map((cloud) => (
            <div
              key={cloud.id}
              className="absolute bg-white rounded-full shadow-md animate-miniCloud"
              style={{
                width: cloud.size,
                height: cloud.size,
                bottom: "40px",
                left: `calc(50% + ${cloud.offset}px)`,
              }}
            ></div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;
