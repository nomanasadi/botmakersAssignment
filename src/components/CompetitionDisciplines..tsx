const sports = [
  {
    title: "Robo Race",
    image: "/robo-race.png",
  },
  {
    title: "Line Follower",
    image: "/line-follower.png",
  },
  {
    title: "RC Racing",
    image: "/rc-racing.png",
  },
  {
    title: "FPV Drone Racing & Aeromodelling",
    image: "/drone.png",
  },
  {
    title: "Robo Hockey",
    image: "/hockey.png",
  },
  {
    title: "Robo War",
    image: "/war.png",
  },
];

const CompetitionDisciplines = () => {
  return (
    <section className="bg-black py-12 md:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Content */}

        <p className="text-red-500 font-semibold text-sm sm:text-base">
          SPORTS
        </p>

        <h1 className="text-white text-3xl sm:text-4xl lg:text-5xl font-orbitron mt-2 mb-8 lg:mb-10">
          COMPETITION DISCIPLINES
        </h1>

        {/* Cards Grid */}

        <div className="relative">
          {/* Background Image */}

          <img
            src="/discipiline-bg.png"
            alt="Circuit Background"
            className="
              hidden md:block
              absolute
              bottom-0
              right-0
              w-[400px]
              lg:w-[550px]
              xl:w-[650px]
              opacity-80
              pointer-events-none
            "
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 lg:gap-6 relative z-10">
            {sports.map((item, index) => (
              <div
                key={index}
                className="
                  bg-[#18181b]
                  rounded-xl
                  overflow-hidden
                  border
                  border-zinc-700
                  hover:border-red-500
                  transition-all
                  duration-300
                  hover:-translate-y-1
                "
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="
                    w-full
                    h-48 sm:h-52 lg:h-44 xl:h-56
                    object-cover
                  "
                />

                <div className="py-1 h-20 flex items-center justify-center">
                  <h3
                    className="
                      text-white
                      text-lg
                      sm:text-xl
                      lg:text-2xl
                      text-center
                      leading-snug
                    "
                  >
                    {item.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompetitionDisciplines;