"use client";

import Image from "next/image";
import { FaFacebook, FaTwitter, FaGithub, FaInstagram } from "react-icons/fa"

export default function Home() {
  return (
    <main className="flex justify-center items-center min-h-screen bg-rose-300">
      <div className="bg-white p-8 rounded-2xl shadow-lg text-center w-80 md:w-96 lg:w-[28rem]">
        <img
          src="moi.jpg"
          alt="Profile"
          className="w-32 h-32 rounded-full mx-auto mb-4"
        />
        <h1 className="text-2xl text-sky-950 font-bold">Joy Liane Genobisa</h1>
        <p className="text-pink-600 mb-4">
         Student Developer who is eager to learn
        </p>
         <div className="flex justify-center space-x-6 mt-6 text-2xl">
          <a
            href="https://www.facebook.com/joyliane.genobisa"
            className="text-blue-600 hover:bg-blue-500 hover:text-white transition p-2 rounded-full border border-blue-600"
            aria-label="Facebook"
          >
            <FaFacebook />
          </a>
          <a
            href="https://github.com/Joliayane"
            className="text-gray-800 hover:bg-gray-500 hover:text-white transition p-2 rounded-full border border-gray-500"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>
          <a
            href="https://www.instagram.com/egueeheue/"
            className="text-pink-500 hover:bg-pink-500 hover:text-white transition p-2 rounded-full border border-pink-500"
            aria-label="Instagram"
          >
            <FaInstagram />
          </a>
        </div>
      </div>
    </main>
  );
}

