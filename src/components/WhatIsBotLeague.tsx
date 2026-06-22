const WhatIsBotLeague = () => {
  const features = [
    {
      number: "1.",
      title: "STRUCTURED EVENTS",
      description:
        "From one-off events to a year-round competitive season.",
    },
    {
      number: "2.",
      title: "DIGITAL IDENTITY",
      description:
        "Your professional robotics legacy, tracked and verified.",
    },
    {
      number: "3.",
      title: "NATIONAL RANKING",
      description:
        "Benchmark your skills against the best engineers in India.",
    },
    {
      number: "4.",
      title: "CAREER PATHWAY",
      description:
        "Turning arena victories into real-world industry opportunities.",
    },
  ];

  return (
    <section className="bg-[#111113] py-12 md:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}

        <h1 className="text-white text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-orbitron mb-10 lg:mb-16">
          WHAT IS BOTLEAGUE?
        </h1>

        {/* Main Layout */}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left Side */}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-10 lg:gap-y-16 lg:gap-x-8">
            {features.map((item, index) => (
              <div key={index}>
                <h2 className="text-red-500 text-3xl sm:text-4xl font-bold">
                  {item.number}
                </h2>

                <h3
                  className="
                    text-white
                    text-xl
                    sm:text-2xl
                    lg:text-3xl
                    font-semibold
                    mt-3
                    leading-tight
                  "
                >
                  {item.title}
                </h3>

                <p
                  className="
                    text-zinc-400
                    text-sm
                    sm:text-base
                    lg:text-lg
                    mt-3
                    leading-relaxed
                  "
                >
                  "{item.description}"
                </p>
              </div>
            ))}
          </div>

          {/* Right Side */}

          <div className="flex justify-center lg:justify-end">
            <img
              src="/whatIsBotLeague.png"
              alt="What is BotLeague"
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

export default WhatIsBotLeague;