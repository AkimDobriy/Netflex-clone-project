import { useState, useEffect } from "react";
import Navbar from "../../Navbar/Navbar";
import hero_banner from "../../assets/hero_banner.jpg";
import hero_title from "../../assets/hero_title.png";
import play_icon from "../../assets/play_icon.png";
import info_icon from "../../assets/info_icon.png";
import TitleCard from "../../TitleCard/TitleCard";
import Footer from "../../Footer/Footer";
import API_KEY from "../../data.js";

function Home() {
  const [movieBanner, setMovieBanner] = useState([]);
  const [popularMovie, setPopularMovie] = useState([]);
  const [upcomingMovie, setUpcomingMovie] = useState([]);
  const [topMovie, setTopMovie] = useState([]);
  const [NowMovie, setNowMovie] = useState([]);

  const getMovieBanner = async () => {
    const res = await fetch(
      `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`,
    );
    const data = await res.json();
    setMovieBanner(data.results[0]);
  };

  const [movies, setMovies] = useState([]);

  const movieList = async () => {
    const res = await fetch(
      `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`,
    );
    const data = await res.json();
    setPopularMovie(data.results);
  };

  const getUpcomingMovie = async () => {
    const res = await fetch(
      `https://api.themoviedb.org/3/movie/upcoming?api_key=${API_KEY}`,
    );
    const data = await res.json();
    setUpcomingMovie(data.results);
  };

  const getTopMovie = async () => {
    const res = await fetch(
      `https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}`,
    );
    const data = await res.json();
    setTopMovie(data.results);
  };

  const getNowMovie = async () => {
    const res = await fetch(
      `https://api.themoviedb.org/3/movie/now_playing?api_key=${API_KEY}`,
    );
    const data = await res.json();
    setNowMovie(data.results);
  };

  useEffect(() => {
    getMovieBanner();
    movieList();
    getUpcomingMovie();
    getTopMovie();
    getNowMovie();
  }, []);

  return (
    <>
      <Navbar />

      <div className="relative">
        <img
          src={`https://image.tmdb.org/t/p/w500${movieBanner.backdrop_path}`}
          alt=""
          className="w-full [mask-image:linear-gradient(to_right,transparent,black_75%)] [-webkit-mask-image:linear-gradient(to_right,transparent,black_75%)]"
        />

        <div className="absolute w-full pl-[6%] bottom-0">
          <h2 className="text-[50px] text-white font-bold">
            {movieBanner.title}
          </h2>
          <p className="max-w-[700px] text-[17px] mb-5 text-[#e5e5e5]">
            {movieBanner.overview}
          </p>
          <div className="flex gap-4">
            <button className="flex items-center gap-2 bg-white text-black px-6 py-2 rounded font-bold hover:bg-gray-200 transition">
              <img src={play_icon} alt="" className="w-[25px]" />
              Play
            </button>
            <button className="flex items-center gap-2 bg-gray-500/50 text-white px-6 py-2 rounded font-bold hover:bg-gray-500/70 transition">
              <img src={info_icon} alt="" className="w-[25px]" />
              More Info
            </button>
          </div>

          <TitleCard title={"Popular on Netflix"} popularMovie={popularMovie} />
        </div>
      </div>

      <div className="pl-[6%]">
        <TitleCard title={"Blocbuster Movies"} NowMovie={NowMovie}/>
        <TitleCard title={"Only on Netflix"} />
        <TitleCard title={"Upcoming"} upcomingMovie={upcomingMovie} />
        <TitleCard title={"Top Pics for you"} topMovie={topMovie} />
      </div>
      <Footer />
    </>
  );
}

export default Home;
