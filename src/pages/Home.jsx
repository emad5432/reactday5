import React, { useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Card from "../components/Card";
import { useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setMovies, setPage } from "../redux/slices/movieSlice";
import MovieSlider from "../components/MovieSlider";
import "./Home.css";

export default function Home() {
    const dispatch = useDispatch();
    const { items: data, page } = useSelector((state) => state.movies);
    const [searchParams, setSearchParams] = useSearchParams();

    const pageFromUrl = parseInt(searchParams.get("page")) || 1;

    useEffect(() => {
        dispatch(setPage(pageFromUrl));
    }, [dispatch, pageFromUrl]);

    useEffect(() => {
        const options = {
            method: "GET",
            headers: {
                accept: "application/json",
                Authorization:
                    "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJjODEwNWJkYzM1NjU3ODJhZTFhMDc4ZTBkNTUyNDM0MCIsIm5iZiI6MTcwNjg5NzE4MS45NCwic3ViIjoiNjViZDJmMWQxMWMwNjYwMTdiZDJkNGU5Iiwic2NvcGVzIjpbImFwaV9yZWFkIl0sInZlcnNpb24iOjF9.XrqiUPk3N9ywirF1gDyzIfdBBHsUpBmgUKKwUODQwqU",
            },
        };

        fetch(
            `https://api.themoviedb.org/3/trending/all/day?language=en-US&page=${page}`,
            options
        )
            .then((res) => res.json())
            .then((res) => {
                dispatch(setMovies(res.results || []));
                setSearchParams({ page });
            })
            .catch((err) => console.error(err));
    }, [page, dispatch, setSearchParams]);

//     return (
//         <>
//  <MovieSlider />
//             <h1 className="capitalize font-bold text-3xl text-center mt-5">
//                 trending movies
//             </h1>

//             <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-3 gap-6 p-6">
//                 {data.length > 0 ? (
//                     data.map((movie) => (
//                         <Card
//                             key={movie?.id}
//                             title={movie?.title}
//                             img={movie?.poster_path}
//                             desc={movie?.overview}
//                             name={movie?.name}
//                             id={movie.id}
//                         />
//                     ))
//                 ) : (
//                     <div className="spinner spinner-grow" />
//                 )}
//             </div>

//             <div className="text-center">
//                 <button
//                     className="btn btn-primary m-5"
//                     onClick={() => dispatch(setPage(page + 1))}
//                 >
//                     <span className="text-white">Next</span>
//                 </button>
//                 <button
//                     className="btn btn-primary m-5"
//                     onClick={() => dispatch(setPage(page > 1 ? page - 1 : 1))}
//                 >
//                     Prev
//                 </button>
//             </div>
             
//         </>
//     );






return (
  <div className="relative min-h-screen overflow-hidden">
    {/* 🔹 خلفية متحركة */}
    <div className="absolute inset-0 animate-gradient bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-[length:400%_400%]" />

    {/* 🔹 طبقة شفافة فوق الخلفية */}
    <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />

    {/* 🔹 المحتوى */}
    <div className="relative z-10">
      <MovieSlider />

      {/* العنوان بتأثير متحرك */}
      <h1 className="capitalize font-extrabold text-5xl text-center mt-10 text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 drop-shadow-lg animate-fadeIn">
        trending movies
      </h1>

      {/* شبكة عرض الأفلام */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 p-8">
        {data.length > 0 ? (
          data.map((movie) => (
            <div
              key={movie?.id}
              className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl hover:border-white/40 hover:scale-105 transition-all duration-300"
            >
              <Card
                title={movie?.title}
                img={movie?.poster_path}
                desc={movie?.overview}
                name={movie?.name}
                id={movie.id}
              />
            </div>
          ))
        ) : (
          <div className="flex justify-center items-center w-full col-span-full">
            <div className="spinner-border text-primary" role="status" />
          </div>
        )}
      </div>

      {/* أزرار التنقل */}
      <div className="text-center mb-10">
        <button
          className="px-6 py-2 mx-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold rounded-full shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300"
          onClick={() => dispatch(setPage(page > 1 ? page - 1 : 1))}
        >
          Prev
        </button>

        <button
          className="px-6 py-2 mx-3 bg-gradient-to-r from-pink-500 to-red-500 text-white font-semibold rounded-full shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300"
          onClick={() => dispatch(setPage(page + 1))}
        >
          Next
        </button>
      </div>
    </div>
  </div>
);







}
