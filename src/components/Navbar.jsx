// import React, { useContext, useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { FavoritesContext } from './Context'
import { useSelector } from 'react-redux'

export default function Navbar() {
    // const { favorites } = useContext(FavoritesContext)
    const favorites = useSelector((state) => state.favorites.items)
    
  return (
    <nav className="bg-gradient-to-r from-indigo-700 via-purple-700 to-pink-700 text-white shadow-lg font-sans">
      <div className="container mx-auto flex items-center justify-between py-4 px-8">
        {/* Logo */}
        <h1 className="text-3xl font-extrabold tracking-wide select-none">
         welcome`<span className="text-yellow-300">emad</span>
        </h1>

        {/* Navigation Links */}
        <ul className="flex space-x-10 text-lg font-semibold">
          {/* Home */}
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                `relative transition-all duration-300 no-underline hover:no-underline active:no-underline focus:no-underline ${
                  isActive
                    ? "text-yellow-300"
                    : "text-white hover:text-yellow-200"
                }`
              }
              style={{ textDecoration: "none" }}
            >
              Home
              <span className="absolute left-0 bottom-[-5px] w-0 h-[2px] bg-yellow-300 rounded-full transition-all duration-300 hover:w-full"></span>
            </NavLink>
          </li>

          {/* Favorites */}
          <li>
            <NavLink
              to="/favorites"
              className={({ isActive }) =>
                `relative transition-all duration-300 flex items-center no-underline hover:no-underline active:no-underline focus:no-underline ${
                  isActive
                    ? "text-yellow-300"
                    : "text-white hover:text-yellow-200"
                }`
              }
              style={{ textDecoration: "none" }}
            >
              Favorites
              <span className="ml-2 bg-yellow-300 text-purple-900 text-sm font-bold px-2 py-0.5 rounded-full shadow-md">
                {favorites.length}
              </span>
              <span className="absolute left-0 bottom-[-5px] w-0 h-[2px] bg-yellow-300 rounded-full transition-all duration-300 hover:w-full"></span>
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
}
