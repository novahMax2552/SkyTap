export default function Navbar() {
  return (
    <nav className="flex items-center p-6 bg-blue-500 text-white shadow-md">
      <h1 className="text-5xl font-extrabold mr-auto">SkyTap</h1>
      <ul className="flex gap-8 text-lg">
        <li className="cursor-pointer hover:text-blue-200">Accueil</li>
        <li className="cursor-pointer hover:text-blue-200">Leaderboard</li>
        <li className="cursor-pointer hover:text-blue-200">Profil</li>
      </ul>
    </nav>
  );
}
import Navbar from "./components/Navbar";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-300 via-blue-400 to-blue-200 relative overflow-hidden">
      {/* Barre de navigation */}
      <Navbar />

      {/* Nuages animés */}
      <div className="absolute inset-0">
        <div className="cloud w-40 h-20 bg-white rounded-full absolute top-20 left-[-200px] animate-cloud1"></div>
        <div className="cloud w-60 h-28 bg-white rounded-full absolute top-40 left-[-250px] animate-cloud2"></div>
        <div className="cloud w-32 h-16 bg-white rounded-full absolute top-60 left-[-180px] animate-cloud3"></div>
        <div className="cloud w-48 h-24 bg-white rounded-full absolute top-80 left-[-140px] animate-cloud4"></div>
      </div>

      {/* Zone de frappe */}
      <main className="flex flex-col items-center justify-center flex-grow relative z-10">
        <h1 className="text-4xl font-bold text-blue-700 mb-6">Bienvenue sur SkyTap</h1>
        <p className="text-lg text-blue-700 mb-4">Tapez le texte ci-dessous aussi vite que possible :</p>

        <div className="bg-white shadow-lg rounded-lg p-6 w-[600px]">
          <p className="text-gray-700 mb-4">
            Le ciel est vaste et infini, tapez ces mots pour commencer votre entraînement.
          </p>
          <textarea
            className="w-full h-32 border border-blue-400 rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-blue-600"
            placeholder="Commencez à taper ici..."
          ></textarea>
        </div>
      </main>
    </div>
  );
}

export default App;
