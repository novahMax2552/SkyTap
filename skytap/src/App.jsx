import { useState } from "react";
import Navbar from "./components/Navbar";

function App() {
  const [miniClouds, setMiniClouds] = useState([]);

  const handleTyping = () => {
    const newCloud = {
      id: Date.now(),
      size: Math.floor(Math.random() * 25) + 20,
      offset: Math.floor(Math.random() * 120) - 60,
    };
    setMiniClouds([...miniClouds, newCloud]);

    setTimeout(() => {
      setMiniClouds((clouds) => clouds.filter((c) => c.id !== newCloud.id));
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-300 via-blue-400 to-blue-500 relative overflow-hidden">
      <Navbar />

      {/* Soleil minimaliste */}
      <div className="absolute top-12 left-12 w-24 h-24 bg-yellow-200 rounded-full shadow-lg blur-sm"></div>

      {/* Zone centrale */}
      <main className="flex flex-col items-center justify-center flex-grow relative z-10">
        <h1 className="text-4xl font-semibold text-white mb-4">
          Bienvenue sur SkyTap
        </h1>
        <p className="text-base text-blue-100 mb-6 font-light">
          Tapez le texte ci-dessous aussi vite que possible :
        </p>

        {/* Bulle flottante géante */}
        <div className="relative bg-white/10 backdrop-blur-lg shadow-2xl rounded-full p-12 w-[800px] border border-white/20 transition-shadow duration-300 focus-within:shadow-blue-300">
          <p className="text-white/80 mb-6 font-light text-center">
            Le ciel est vaste et infini, tapez ces mots pour commencer votre entraînement.
          </p>
          <textarea
            onInput={handleTyping}
            className="w-full h-40 bg-transparent border border-white/30 rounded-lg p-6 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-300"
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
