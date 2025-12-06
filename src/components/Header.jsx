import React from "react";

export default function Header() {
  return (
    <header data-purpose="Main website header">
      <nav className="flex justify-between items-center">
        <div className="text-2xl font-bold">
          <a className="text-white" href="#">
            Luca<span className="font-normal text-custom-gray">DCZ.</span>
          </a>
        </div>

        <div className="space-x-10 text-custom-light-gray text-lg hidden md:block">
          <a className="hover:text-white transition-colors" href="#">Home</a>
          <a className="hover:text-white transition-colors" href="#">Projects</a>
          <a className="hover:text-white transition-colors" href="#">About</a>
        </div>

        <button
          className="w-12 h-12 rounded-full border border-gray-600 flex items-center justify-center hover:bg-gray-800 transition-colors md:hidden"
          aria-label="Open menu"
        >
          <svg fill="none" height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
            <path d="M4 6H20" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
            <path d="M4 12H20" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
            <path d="M4 18H20" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
          </svg>
        </button>
      </nav>
    </header>
  );
}