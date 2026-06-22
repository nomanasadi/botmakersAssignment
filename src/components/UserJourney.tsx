const steps = [
  {
    id: 1,
    title: "BUILD YOUR TEAM",
    icon: "/setting.png",
  },
  {
    id: 2,
    title: "COMPETE ACROSS INDIA",
    icon: "/tajmahal.png",
  },
  {
    id: 3,
    title: "EARN NATIONAL RANKING & VALUE",
    icon: "/ranking.png",
  },
  {
    id: 4,
    title: "JOIN THE LEAGUE",
    icon: "/people.png",
  },
];

const UserJourney = () => {
  return (
    <section className="bg-black py-12 md:py-16 lg:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Content */}

        <p className="text-center text-red-500 font-semibold text-lg sm:text-xl md:text-2xl">
          USER JOURNEY
        </p>

        <h1 className="text-center text-white text-3xl sm:text-4xl lg:text-5xl font-orbitron mt-2">
          YOUR PATH TO THE LEAGUE
        </h1>

        <p className="text-center text-zinc-500 mt-3 text-sm sm:text-base">
          Lorem Ipsum Lorem Ipsum Lorem Ipsum
        </p>

        {/* Timeline */}

        <div className="relative mt-12 md:mt-20">
          {/* Horizontal Line Desktop */}

          <div className="hidden md:block absolute top-13 left-[5%] right-[5%] h-[2px] bg-blue-600" />

          {/* Vertical Line Mobile */}

          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-20 w-[2px] bg-blue-600 md:hidden" />

          <div className="flex flex-col md:flex-row items-center md:justify-between gap-12 md:gap-4">
            {steps.map((step) => (
              <div
                key={step.id}
                className="relative z-10 flex flex-col items-center max-w-[220px]"
              >
                {/* Circle */}

                <div className="h-20 w-20 sm:h-24 sm:w-24 rounded-full border-[6px] sm:border-[8px] border-zinc-700 bg-black flex items-center justify-center">
                  <div className="h-16 w-16 sm:h-20 sm:w-20 rounded-full border-2 border-blue-600 flex items-center justify-center">
                    <img
                      src={step.icon}
                      alt={step.title}
                      className="h-6 w-6 sm:h-8 sm:w-8 object-contain"
                    />
                  </div>
                </div>

                {/* Step */}

                <p className="text-red-500 mt-5 text-sm sm:text-base">
                  STEP {step.id}
                </p>

                {/* Title */}

                <h3 className="text-white text-center mt-2 font-medium text-sm sm:text-base lg:text-lg">
                  {step.title.split(" ").slice(0,2).join(" ")} <br /> {step.title.split(" ").slice(2).join(" ")} 
                </h3>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default UserJourney;