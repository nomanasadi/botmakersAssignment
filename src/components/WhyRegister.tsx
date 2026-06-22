import React from "react";

const advantages = [
  {
    icon: "/nationalRecog.png",
    title: "NATIONAL RECOGNITION",
    description:
      "Benchmark your skills on India's official robotics leaderboard.",
  },
  {
    icon: "/judging.png",
    title: "FAIR JUDGING",
    description:
      "Compete with confidence under standardized, expert-led evaluation.",
  },
  {
    icon: "/careerOps.png",
    title: "CAREER OPS",
    description:
      "Bridge the gap between arena victories and top-tier tech placements.",
  },
  {
    icon: "/energy.png",
    title: "HIGH - ENERGY ECO",
    description:
      "Join a nationwide community of elite innovators and robotics athletes.",
  },
];

const WhyRegister = () => {
  return (
    <section className="bg-[#111113] py-12 md:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}

        <p className="text-[#ff4b4b] text-lg sm:text-xl lg:text-2xl font-semibold uppercase">
          Why Register ?
        </p>

        <h1 className="text-white text-3xl sm:text-4xl lg:text-5xl font-orbitron mt-2 uppercase">
          THE LEAGUE ADVANTAGE
        </h1>

        {/* Main Grid */}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 mt-10 lg:mt-16 items-center">
          {/* Left */}

          <div className="space-y-8 sm:space-y-10 lg:space-y-14">
            {advantages.map((item, index) => (
              <div
                key={index}
                className="
                  flex
                  flex-col
                  sm:flex-row
                  gap-5
                  sm:gap-6
                  items-start
                "
              >
                {/* Icon */}

                <div className="shrink-0">
                  <img
                    src={item.icon}
                    alt={item.title}
                    className="
                      w-14
                      h-14
                      sm:w-16
                      sm:h-16
                      lg:w-20
                      lg:h-20
                      object-contain
                    "
                  />
                </div>

                {/* Content */}

                <div>
                  <h2
                    className="
                      text-white
                      text-xl
                      sm:text-2xl
                      lg:text-3xl
                      xl:text-4xl
                      font-semibold
                      leading-tight
                    "
                  >
                    {item.title}
                  </h2>

                  <p
                    className="
                      text-zinc-400
                      text-sm
                      sm:text-base
                      lg:text-lg
                      xl:text-xl
                      mt-3
                      max-w-xl
                      leading-relaxed
                    "
                  >
                    "{item.description}"
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right */}

          <div className="flex justify-center lg:justify-end">
            <img
              src="/leaderboard.png"
              alt="leaderboard"
              className="
                w-full
                max-w-sm
                sm:max-w-md
                lg:max-w-xl
                xl:max-w-2xl
                h-auto
                object-contain
              "
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyRegister;