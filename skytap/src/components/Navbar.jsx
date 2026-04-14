export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-10 py-6 bg-transparent backdrop-blur-md text-white z-50">
      {/* Logo SkyTap */}
      <h1 className="text-3xl font-semibold tracking-wide hover:text-blue-200 transition-colors duration-300">
        SkyTap
      </h1>

      {/* Menu minimaliste */}
      <ul className="flex gap-10 text-base font-light">
        <li className="cursor-pointer hover:text-blue-200 transition-colors duration-300">
          Accueil
        </li>
        <li className="cursor-pointer hover:text-blue-200 transition-colors duration-300">
          Leaderboard
        </li>
        <li className="cursor-pointer hover:text-blue-200 transition-colors duration-300">
          Profil
        </li>
      </ul>
    </nav>
  );
}
