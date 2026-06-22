import JoinCard from "./JoinCard";

const JoinEcosystem = () => {
  const cards = [
    {
      title: "BECOME A JUDGE",
    },

    {
      title: "VOLUNTEER",
    },

    {
      title: "COMMUNITY MEMBER",
    },
  ];

  return (
    <section className="bg-black py-12 md:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}

        <h1 className="text-white text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-orbitron mb-8 md:mb-12 lg:mb-16">
          JOIN THE ECOSYSTEM
        </h1>

        {/* Cards */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {cards.map((item, index) => (
            <JoinCard
              key={index}
              title={item.title}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default JoinEcosystem;