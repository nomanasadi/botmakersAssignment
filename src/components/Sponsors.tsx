const Sponsors = () => {
  const sponsors = [
    {
      name: "NIT DELHI",
      image: "/nit-delhi.png",
    },
    {
      name: "INDIAN BIT",
      image: "/indian-bit.png",
    },
    {
      name: "NIT SILCHAR",
      image: "/nit-silchar.png",
    },
    {
      name: "ROBO COMPANY",
      image: "/robo1.png",
    },
    {
      name: "IIT BOMBAY",
      image: "/iit-bombay.png",
    },
    {
      name: "ROBO COMPANY",
      image: "/robo2.png",
    },
  ];

  return (
    <section className="bg-black py-12 md:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}

        <h2 className="text-white text-3xl sm:text-4xl lg:text-5xl font-orbitron mb-8 md:mb-12 lg:mb-14">
          SPONSORS
        </h2>

        {/* Sponsors Grid */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-y-12 lg:gap-y-16">
          {sponsors.map((item, index) => (
            <div
              key={index}
              className="
                flex
                flex-col
                sm:flex-row
                items-center
                gap-4
                sm:gap-5
                text-center
                sm:text-left
              "
            >
              <img
                src={item.image}
                alt={item.name}
                className="
                  w-20
                  h-16
                  sm:w-24
                  sm:h-20
                  lg:w-28
                  lg:h-20
                  object-contain
                  opacity-80
                "
              />

              <h3
                className="
                  text-white
                  text-xl
                  sm:text-2xl
                  lg:text-3xl
                  leading-tight
                "
              >
                {item.name}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Sponsors;