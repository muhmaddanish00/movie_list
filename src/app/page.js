"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import heroImage from "../../public/hero.png";
import Search from "@/components/Search";
import MovieCard from "@/components/MovieCard";
import { SpinnerCustom } from "@/components/Spinner";
import { useDebounce } from "react-use";
import { getTrendingMovies } from "@/appWrite"

const url =
  "https://api.themoviedb.org/3/discover/movie?include_adult=false&include_video=false&language=en-US&page=1&sort_by=popularity.desc";

const options = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization:
      "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIxOWMyNGY3NGFiOWM1ZTU5ZDExNDBiODhmNGIzM2VmZSIsIm5iZiI6MTc2MDc5ODMxOC43NTMsInN1YiI6IjY4ZjNhNjZlYjcyZDkwNmE5YTg5YzY1NCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.sqy690BHkhSTuuI2o5FjqxpnfxG5q_7EcXLpAP5MQEQ",
  },
};

function Page() {
  const [errorMessage, setErrorMessage] = useState("");
  const [movieList, setMovieList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchI, setSearchI] = useState("");
  const [debounceSearch, setDebounceSearch] = useState("");
  const [trendingMovies, setTrendingMovies] = useState([]);

  useDebounce(() => setDebounceSearch(searchI), 500, [searchI]);

  const fetchMovie = async (query = "") => {
    setErrorMessage("");
    setLoading(true);
    try {
      // ✅ Fixed URL (true instead of tru)
      const endpoint = query
        ? `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(
            query
          )}&include_adult=true&language=en-US&page=1`
        : `https://api.themoviedb.org/3/discover/movie?include_adult=false&include_video=false&language=en-US&page=1&sort_by=popularity.desc`;

      const response = await fetch(endpoint, options);

      if (!response.ok) {
        throw new Error("Failed to fetch the movie");
      }

      const data = await response.json();
      console.log(data);

      if (!data.results || data.results.length === 0) {
        setMovieList([]);
        setErrorMessage("No movies found.");
        return;
      }

      setMovieList(data.results);
    
    } catch (error) {
      console.error("Error fetching movie:", error);
      setErrorMessage("Please try again later.");
    } finally {
      setLoading(false);
    }
  };
  const loadTrendingMovies = async () => {
    try {
      const movies = await getTrendingMovies();

      setTrendingMovies(movies);
    } catch (error) {
      console.error(`Error fetching trending movies: ${error}`);
    }
  };

  useEffect(() => {
    fetchMovie(debounceSearch);
  }, [debounceSearch]);

  useEffect(() => {
    loadTrendingMovies();
  }, []);

  return (
    <main className="mt-20">
      <header className="flex flex-col justify-center items-center">
        <Image
          src={heroImage}
          alt="hero-image"
          height={400}
          width={400}
          className="mx-6 w-[300px] md:w-[400px]"
        />
        <p className="text-center md:text-4xl text-3xl font-bold text-gray-200">
          Get Your Favorite <span className="text-orange-500">Movies</span>
        </p>
        <h1 className="text-center md:text-4xl text-3xl font-bold text-gray-200">
          Here, And <span className="text-orange-500">Enjoy</span> it!
        </h1>
        <Search searchI={searchI} setSearchI={setSearchI} />
      </header>
       {trendingMovies.length > 0 && (
          <section className="trending">
            <h2>Trending Movies</h2>

            <ul>
              {trendingMovies.map((movie, index) => (
                <li key={movie.$id}>
                  <p>{index + 1}</p>
                  <Image src={movie.poster_url} alt={movie.title} />
                </li>
              ))}
            </ul>
          </section>
        )}


      <section className="flex flex-col justify-center items-center mt-6 w-[80%] mx-auto">
        <h1 className="text-gray-200 font-bold text-3xl">All Movies</h1>
        {loading ? (
          <SpinnerCustom />
        ) : errorMessage ? (
          <p className="text-red-700 text-xl mt-10">{errorMessage}</p>
        ) : (
          <ul className="grid md:grid-cols-3 lg:grid-cols-4 gap-2 p-4 ">
            {movieList.map((movie) => (
              <MovieCard movie={movie} key={movie.id} />
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}

export default Page;
