import React from "react";

const upcoming = [
  {
    title: "Event in Mumbai",
    date: "11/11/25",
    location: "BKC",
    category: "Lorem",
  },

  {
    title: "Event in Delhi",
    date: "11/11/25",
    location: "BKC",
    category: "Lorem",
  },
];

const pastResults = [
  "Bengaluru Regionals",
  "Bengaluru Regionals",
  "Bengaluru Regionals",
];

const Competition = () => {
  return (
    <section className="bg-[#121214] py-12 md:py-16 relative overflow-hidden">
      {/* Glow */}
      <div className="absolute -left-20 bottom-0 w-80 h-80 bg-red-500/15 blur-[60px]" />
      <div className="absolute -right-10 top-20 w-80 h-[424px] bg-red-500/15 blur-[60px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Heading */}
        <h1 className="text-white text-3xl sm:text-4xl lg:text-5xl font-orbitron mb-8 lg:mb-10">
          COMPETITIONS & EVENTS
        </h1>

        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {/* LEFT */}

          <div>
            <h3 className="text-[#ff4d4d] text-xl sm:text-2xl font-orbitron mb-4">
              LIVE NOW
            </h3>

            <div className="bg-[#18181B] border border-zinc-700 rounded-xl p-4 sm:p-5 min-h-[400px] lg:h-[450px]">
              <div className="flex flex-col sm:flex-row sm:justify-between gap-4">
                <div>
                  <h2 className="text-white text-xl sm:text-2xl">
                    Bengaluru Regionals
                  </h2>

                  <p className="text-zinc-500">Lorem Ipsum</p>
                </div>

                <span className="bg-[#ff4d4d] text-xs px-3 py-1 rounded text-white h-fit w-fit">
                  Ongoing
                </span>
              </div>

              <hr className="border-zinc-700 my-5" />

              {/* Bracket */}

              <div className="">
                <div className="mt-10 flex min-w-[650px]">
                  {/* left */}

                  <div className="space-y-8">
                    <div className="w-20 h-6 bg-zinc-600 rounded" />

                    <div className="w-20 h-6 bg-zinc-600 rounded" />

                    <div className="w-20 h-6 bg-zinc-600 rounded" />

                    <div className="w-20 h-6 bg-zinc-600 rounded" />
                  </div>

                  <div className="space-y-12 mt-2">
                    <div className="bg-red-600 h-[2px] w-6" />

                    <div className="bg-red-600 h-[2px] w-6 mt-14" />

                    <div className="bg-red-600 h-[2px] w-6 mt-10" />

                    <div className="bg-red-600 h-[2px] w-6 mt-14" />
                  </div>

                  <div>
                    <div className="bg-red-600 h-[168px] w-[2px] mt-2" />
                  </div>

                  <div className="space-y-12">
                    <div className="bg-red-600 h-[2px] w-6 mt-10" />

                    <div className="bg-red-600 h-[2px] w-6 mt-[100px]" />
                  </div>

                  {/* center */}

                  <div className="space-y-20 mt-8">
                    <div className="w-20 h-6 bg-zinc-600 rounded" />

                    <div className="w-20 h-6 bg-zinc-600 rounded" />
                  </div>

                  <div className="space-y-12">
                    <div className="bg-red-600 h-[2px] w-6 mt-10" />

                    <div className="bg-red-600 h-[2px] w-6 mt-[101px]" />
                  </div>

                  <div>
                    <div className="bg-red-600 h-[105px] w-[2px] mt-10" />
                  </div>

                  <div>
                    <div className="bg-red-600 h-[105px] w-[2px] mt-10" />
                  </div>

                  <div>
                    <div className="bg-red-600 h-[2px] w-6 mt-[90px]" />
                  </div>

                  {/* final */}

                  <div className="mt-20">
                    <div className="w-20 h-6 bg-zinc-600 rounded" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CENTER */}

          <div>
            <h3 className="text-white text-xl sm:text-2xl font-orbitron mb-4">
              UPCOMING
            </h3>

            <div className="space-y-4">
              {upcoming.map((item, index) => (
                <div
                  key={index}
                  className="bg-[#18181B] border border-zinc-700 rounded-xl p-4 sm:p-5"
                >
                  <h2 className="text-white text-xl sm:text-2xl lg:text-3xl">
                    {item.title}
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
                    <div>
                      <p className="text-zinc-400 text-sm">Date</p>

                      <p className="text-white">{item.date}</p>
                    </div>

                    <div>
                      <p className="text-zinc-400 text-sm">Location</p>

                      <p className="text-white">{item.location}</p>
                    </div>

                    <div>
                      <p className="text-zinc-400 text-sm">Category</p>

                      <p className="text-white">{item.category}</p>
                    </div>
                  </div>

                  <button className="mt-6 w-full bg-[#ff4d4d] py-3 rounded-lg text-white font-semibold hover:bg-[#ff3b3b] transition">
                    REGISTER
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT */}

          <div className="md:col-span-2 xl:col-span-1">
            <h3 className="text-white text-xl sm:text-2xl font-orbitron mb-4">
              PAST RESULTS
            </h3>

            <div className="bg-[#18181B] border border-zinc-700 rounded-xl p-4 sm:p-6 min-h-[300px] lg:h-[450px]">
              {pastResults.map((item, index) => (
                <div key={index}>
                  <h2 className="text-white text-xl sm:text-2xl">{item}</h2>

                  <p className="text-zinc-500">Lorem Ipsum</p>

                  {index !== pastResults.length - 1 && (
                    <hr className="border-zinc-700 my-5" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Competition;