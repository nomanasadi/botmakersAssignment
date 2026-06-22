import React from "react";

type Props = {
  title: string;
  date: string;
  location: string;
};

const CompetitionCard = ({
  title,
  date,
  location,
}: Props) => {
  return (
    <div
      className="
        bg-[#161616]
        border
        border-zinc-800
        rounded-lg sm:rounded-xl
        p-4 sm:p-5 lg:p-6
        h-full
        flex
        flex-col
      "
    >
      <h3 className="text-white text-lg sm:text-xl lg:text-2xl font-semibold">
        {title}
      </h3>

      <p className="text-gray-400 text-sm sm:text-base mt-3">
        {date}
      </p>

      <p className="text-gray-400 text-sm sm:text-base mt-1">
        {location}
      </p>

      <button
        className="
          mt-5
          sm:mt-6
          w-full
          bg-red-500
          text-white
          text-sm sm:text-base
          font-medium
          py-2.5 sm:py-3
          rounded-lg
          hover:bg-red-600
          transition-colors
        "
      >
        REGISTER
      </button>
    </div>
  );
};

export default CompetitionCard;