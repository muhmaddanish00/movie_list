
import Image from "next/image";
import React from "react";
import ratingIcon from "../../public/Rating.svg";

const MovieCard = ({
  movie: { title, poster_path, vote_average, release_date, original_language },
}) => {
  return (
    <div className="flex flex-col w-[80%] justify-center items-center bg-gray-700 my-2 cursor-pointer hover:opacity-60 rounded-lg">
      <Image
        src={
          poster_path
            ? `https://image.tmdb.org/t/p/w500${poster_path}`
            : "/no-movie.png"
        }
        alt={title}
        width={150}
        height={200}
        className="object-cover rounded-2xl p-4 w-full "
      />
      <div className="flex items-start flex-col w-full p-2">
        <p className="text-gray-100 font-medium mt-1">{title}</p>
        <div className="flex items-center gap-x-1.5 text-gray-100 ">
          <Image src={ratingIcon} alt="rating" width={20} height={20} />
          <span>{Math.floor(vote_average)/10}</span>
          <h1>•</h1>
          <div className="text-white font-medium opacity-50">{original_language}</div>
          <h1>•</h1>

          <p className="text-white font-medium opacity-70">{release_date}</p>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
