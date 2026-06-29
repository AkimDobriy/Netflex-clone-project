import { useRef, useEffect, useState } from "react";
import cards_data from "../assets/cards/Cards_data";
import API_KEY from "../data.js";

function TitleCard({ title, popularMovie, upcomingMovie, topMovie, NowMovie }) {

  const cardRef = useRef(null);

  useEffect(() => {
    const cardElement = cardRef.current;

    const handleWeel = (evt) => {
      evt.preventDefault();
      cardElement.scrollLeft += evt.deltaY;
    };

    if (cardElement) {
      cardElement.addEventListener("wheel", handleWeel, { passive: false });
    }

    return () => {
      if (cardElement) {
        cardElement.removeEventListener("wheel", handleWeel);
      }
    };
  }, []);

  return (
    <>
      <div className="mt-[50px] mb-[30px]">
        <h2 className="mb-2 text-[20px] font-semibold text-white">{title}</h2>
        <div
          ref={cardRef}
          className="flex flex-nowrap overflow-x-auto gap-4 p-4 scroll-smooth [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
        >
          {popularMovie?.map((movie, i) => (
            <div key={i} className="flex-shrink-0 w-48">
              <img
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt=""
                className="w-full h-auto rounded-lg"
              />
              <p className="text-white mt-2 font-medium text-white">
                {movie.title}
              </p>
            </div>
          ))}

           {upcomingMovie?.map((movie, i) => (
            <div key={i} className="flex-shrink-0 w-48">
              <img
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt=""
                className="w-full h-auto rounded-lg"
              />
              <p className="text-white mt-2 font-medium text-white">
                {movie.title}
              </p>
            </div>
          ))}
          {topMovie?.map((movie, i) => (
            <div key={i} className="flex-shrink-0 w-48">
              <img
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt=""
                className="w-full h-auto rounded-lg"
              />
              <p className="text-white mt-2 font-medium text-white">
                {movie.title}
              </p>
            </div>
          ))}
            {NowMovie?.map((movie, i) => (
            <div key={i} className="flex-shrink-0 w-48">
              <img
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt=""
                className="w-full h-auto rounded-lg"
              />
              <p className="text-white mt-2 font-medium text-white">
                {movie.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default TitleCard;
