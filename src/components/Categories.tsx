const categories = [
  {
    title: "MINI MAKERS",
    description: "Where Creativity Meets Logic.",
    icon: "/category1.png",
    active: true,
  },
  {
    title: "JUNIOR INNOVATORS",
    description: "Engineering & Strategy Fundamentals.",
    icon: "/category2.png",
  },
  {
    title: "YOUNG ENGINEERS",
    description: "Advanced Wireless & Autonomous Control.",
    icon: "/category3.png",
  },
  {
    title: "ROBO MINDS",
    description: "Elite Professional Sports & Robotics.",
    icon: "/category4.png",
  },
];

const Categories = () => {
  return (
    <section className="bg-[#111113] py-12 md:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <h1 className="text-white text-3xl sm:text-4xl lg:text-5xl font-orbitron mb-8 lg:mb-12">
          CATEGORIES
        </h1>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 lg:gap-6">
          {categories.map((item, index) => (
            <div
              key={index}
              className={`
                rounded-xl
                p-6 lg:p-7
                transition-all
                hover:border-yellow-500
                ${
                  item.active
                    ? "border border-yellow-500 bg-[#2a2720]"
                    : "border border-zinc-700 bg-[#1d1d20]"
                }
              `}
            >
              <div className="h-full flex flex-col justify-between">
                <div>
                  {/* Icon */}
                  <img
                    src={item.icon}
                    alt={item.title}
                    className="w-14 sm:w-16 lg:w-auto"
                  />

                  {/* Title */}
                  <h2 className="text-white text-2xl sm:text-3xl font-semibold mt-5 leading-tight">
                    {item.title}
                  </h2>

                  {/* Description */}
                  <p className="text-zinc-400 mt-3 sm:mt-4 text-sm sm:text-base leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Button */}
                <button className="text-red-500 mt-6 lg:mt-7 font-semibold text-sm sm:text-base">
                  LEARN MORE →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;