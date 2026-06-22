const HeroSection = () => {
  return (
    <section className="relative min-h-[600px] lg:h-[700px] overflow-hidden bg-black">
      {/* Background Image */}

      <img
        src="/heroImg.png"
        alt="Hero"
        className="
          absolute
          inset-0
          w-full
          h-full
          object-cover
          lg:w-[75%]
          lg:left-auto
          lg:right-0
        "
      />

      {/* Dark Overlay for Mobile */}

      <div className="absolute inset-0 bg-black/70 lg:hidden z-10" />

      {/* Left Fade for Desktop */}

      <div
        className="
          hidden
          lg:block

          absolute
          right-[75%]
          top-0

          h-full
          w-[220px]

          translate-x-full

          bg-gradient-to-r
          from-black
          to-transparent

          z-10
        "
      />

      {/* Content */}

      <div className="relative z-20 h-full flex items-center">
        <div
          className="
            max-w-3xl

            px-4
            sm:px-6
            lg:px-0

            mx-auto
            lg:mx-0

            lg:ml-16

            text-center
            lg:text-left
          "
        >
          <h1
            className="
              text-white

              text-4xl
              sm:text-5xl
              md:text-6xl
              lg:text-7xl

              leading-tight

              tracking-wide
            "
            style={{
              fontFamily: "Orbitron, sans-serif",
              fontWeight: 500,
              letterSpacing: "0.03em",
            }}
          >
            INDIA'S ULTIMATE

            <br />

            ROBOTICS ARENA
          </h1>

          <p
            className="
              text-gray-300

              text-lg
              sm:text-xl
              lg:text-2xl

              mt-5

              leading-relaxed
            "
          >
            Build. Compete. Rank.

            <br className="hidden sm:block" />

            The National Ecosystem for Robotics Arena
          </p>

          <div
            className="
              flex

              flex-col
              sm:flex-row

              gap-4

              justify-center
              lg:justify-start

              mt-8
              lg:mt-10
            "
          >
            <button
              className="
                bg-red-500

                px-6
                sm:px-8

                py-3
                sm:py-4

                rounded-lg

                text-white
                font-semibold

                hover:bg-red-600

                transition
              "
            >
              CREATE ACCOUNT
            </button>

            <button
              className="
                border
                border-white/70

                px-6
                sm:px-8

                py-3
                sm:py-4

                rounded-lg

                text-white
                font-semibold

                hover:bg-white
                hover:text-black

                transition
              "
            >
              EXPLORE EVENTS
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;