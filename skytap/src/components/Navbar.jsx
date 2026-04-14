export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-12 py-6 
      bg-white/10 backdrop-blur-md border-b border-white/20 
      rounded-b-2xl shadow-lg text-white z-50">
      
      {/* Logo SkyTap */}
      <h1 className="text-3xl font-bold tracking-wide 
        bg-gradient-to-r from-blue-200 via-blue-300 to-blue-400 
        bg-clip-text text-transparent drop-shadow-md 
        hover:scale-105 transition-transform duration-300">
        SkyTap
      </h1>

      {/* Menu stylisé */}
      <ul className="flex gap-12 text-lg font-light">
        <li className="relative cursor-pointer group">
          <span className="transition-colors duration-300 group-hover:text-blue-200">
            Accueil
          </span>
          <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-200 transition-all duration-300 group-hover:w-full"></span>
        </li>
        <li className="relative cursor-pointer group">
          <span className="transition-colors duration-300 group-hover:text-blue-200">
            Leaderboard
          </span>
          <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-200 transition-all duration-300 group-hover:w-full"></span>
        </li>
        <li className="relative cursor-pointer group">
          <span className="transition-colors duration-300 group-hover:text-blue-200">
            Profil
          </span>
          <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-200 transition-all duration-300 group-hover:w-full"></span>
        </li>
      </ul>
    </nav>
  );
}
