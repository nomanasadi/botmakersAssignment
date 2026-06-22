type JoinCardProps = {
  title: string;
};

const JoinCard = ({ title }: JoinCardProps) => {
  return (
    <div
      className="
        bg-[#111]
        border
        border-zinc-700
        rounded-xl
        p-5 sm:p-6
        w-full
        max-w-md
        mx-auto
      "
    >
      <h2
        className="
          text-white
          font-orbitron
          text-xl
          sm:text-2xl
          mb-6
          sm:mb-8
        "
      >
        {title}
      </h2>

      <div className="space-y-4">
        <input
          placeholder="Name"
          className="
            w-full
            h-11 sm:h-12
            px-4

            bg-[#1b1b1d]

            border
            border-zinc-500

            rounded-md

            text-white
            text-sm sm:text-base

            placeholder:text-zinc-500

            outline-none
            focus:border-red-500
            transition
          "
        />

        <input
          placeholder="Location"
          className="
            w-full
            h-11 sm:h-12
            px-4

            bg-[#1b1b1d]

            border
            border-zinc-500

            rounded-md

            text-white
            text-sm sm:text-base

            placeholder:text-zinc-500

            outline-none
            focus:border-red-500
            transition
          "
        />

        <input
          placeholder="Enroll"
          className="
            w-full
            h-11 sm:h-12
            px-4

            bg-[#1b1b1d]

            border
            border-zinc-500

            rounded-md

            text-white
            text-sm sm:text-base

            placeholder:text-zinc-500

            outline-none
            focus:border-red-500
            transition
          "
        />

        <button
          className="
            w-full
            h-12 sm:h-14

            bg-[#ff4d4d]

            rounded-md

            text-white
            text-lg sm:text-xl
            font-semibold

            hover:bg-[#ff3a3a]
            transition
          "
        >
          SIGN UP
        </button>
      </div>
    </div>
  );
};

export default JoinCard;