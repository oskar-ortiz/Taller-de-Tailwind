"use client";

export default function Home() {
  const professionals = [
    {
      id: 1,
      name: "David Portillo",
      role: "Practicante Senior",
      rating: 5.0,
      hours: 599,
      month: 12,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=500&fit=crop",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
      badge: "Destacado",
      color: "blue",
    },
    {
      id: 2,
      name: "Alex Calpa",
      role: "Creative Director",
      rating: 5.0,
      hours: 150,
      month: 24,
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=500&h=500&fit=crop",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop",
      badge: "Experto",
      color: "orange",
    },
    {
      id: 3,
      name: "Sarah Valencia",
      role: "UX Designer",
      rating: 4.8,
      hours: 320,
      month: 18,
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&h=500&fit=crop",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
      badge: "Especial",
      color: "pink",
    },
    {
      id: 4,
      name: "James Arango",
      role: "Backend Developer",
      rating: 4.9,
      hours: 480,
      month: 15,
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&h=500&fit=crop",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop",
      badge: "Recomendado",
      color: "green",
    },
  ];

  const getBgGradient = (color: string) => {
    const gradients: { [key: string]: string } = {
      blue: "from-blue-500 to-cyan-500",
      orange: "from-orange-500 to-amber-500",
      pink: "from-pink-500 to-rose-500",
      green: "from-green-500 to-emerald-500",
    };
    return gradients[color] || gradients.blue;
  };

  const getBadgeColor = (color: string) => {
    const colors: { [key: string]: string } = {
      blue: "bg-blue-100 text-blue-700",
      orange: "bg-orange-100 text-orange-700",
      pink: "bg-pink-100 text-pink-700",
      green: "bg-green-100 text-green-700",
    };
    return colors[color] || colors.blue;
  };

  return (
    <section className="w-full">
      <div className="w-full flex flex-col items-center">
        {/* Grid de cards */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
          {professionals.map((prof) => (
            <article
              key={prof.id}
              className="group flex flex-col items-center bg-white rounded-3xl overflow-hidden border border-slate-200/50 transition-all duration-300 hover:shadow-xl hover:border-slate-300 h-full"
            >
              {/* Imagen superior con overlay */}
              <div className="w-full h-48 sm:h-52 relative overflow-hidden bg-gradient-to-br from-slate-200 to-slate-300">
                <img
                  src={prof.image}
                  alt={prof.name}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${getBgGradient(prof.color)} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
              </div>

              {/* Avatar con badge */}
              <div className="relative -mt-10 z-10 flex flex-col items-center">
                <img
                  src={prof.avatar}
                  alt={prof.name}
                  className="w-24 h-24 sm:w-28 sm:h-28 rounded-full border-4 border-white object-cover shadow-lg"
                />
                <div className={`mt-2 px-3 py-1 rounded-full text-xs font-bold ${getBadgeColor(prof.color)}`}>
                  {prof.badge}
                </div>
              </div>

              {/* Contenido principal */}
              <div className="w-full flex flex-col items-center px-6 pt-4 pb-6 text-center flex-grow">
                {/* Nombre */}
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 mt-3 leading-tight">
                  {prof.name}
                </h2>

                {/* Rol */}
                <p className="text-xs sm:text-sm text-slate-600 mt-2 font-medium">
                  {prof.role}
                </p>

                {/* Divider */}
                <div className="w-12 h-1 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full mt-4"></div>

                {/* Información adicional */}
                <div className="w-full flex flex-row justify-around items-center mt-6 pt-6 border-t border-slate-100">
                  {/* Rating */}
                  <div className="flex flex-col items-center gap-1">
                    <span className="text-lg sm:text-2xl font-bold text-amber-500">
                      {prof.rating}
                    </span>
                    <span className="text-xs text-slate-600 font-semibold">Rating</span>
                  </div>

                  {/* Hours */}
                  <div className="flex flex-col items-center gap-1">
                    <span className="text-lg sm:text-2xl font-bold text-blue-600">
                      {prof.hours}
                    </span>
                    <span className="text-xs text-slate-600 font-semibold">Horas</span>
                  </div>

                  {/* Month */}
                  <div className="flex flex-col items-center gap-1">
                    <span className="text-lg sm:text-2xl font-bold text-purple-600">
                      {prof.month}
                    </span>
                    <span className="text-xs text-slate-600 font-semibold">Meses</span>
                  </div>
                </div>

                {/* Botón */}
                <button className="w-full mt-6 px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white text-sm font-bold rounded-xl border-0 cursor-pointer transition-all duration-300 hover:shadow-lg hover:from-blue-700 hover:to-cyan-700 active:scale-95">
                  Contactar
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
