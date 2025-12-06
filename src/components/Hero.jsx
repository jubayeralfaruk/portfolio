import React from "react";

export default function Hero() {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
      <div data-purpose="Hero text content and call-to-action buttons">
        <p className="text-xl text-custom-light-gray mb-4">Hey, I'm Luca 👋</p>

        <h1 className="md:text-8xl font-black leading-tight text-9xl">
          <span className="text-custom-purple">Frontend</span><br />
          <span className="text-white font-normal">Developer</span>
        </h1>

        <p className="text-xl text-custom-gray mt-8 max-w-lg">
          I'm a frontend developer based in Italy, I'll help you build beautiful websites your users will love.
        </p>

        <div className="mt-12 flex items-center space-x-4">
          <a className="bg-custom-purple text-white px-8 py-3 rounded-md font-semibold text-lg hover:bg-purple-700 transition-colors" href="#">Get In Touch</a>
          <a className="bg-white text-custom-dark px-8 py-3 rounded-md font-semibold text-lg hover:bg-gray-200 transition-colors" href="#">Browse Projects</a>
        </div>
      </div>

      <div className="flex justify-center items-center relative w-full max-w-md mx-auto lg:max-w-none lg:mx-0" data-purpose="Profile image with rotating border">
        <div className="absolute w-[110%] h-[110%]">
          <svg className="animate-spin-slow" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <circle cx="50" cy="50" fill="none" r="48" stroke="#6E44FF" strokeWidth="0.5"></circle>
          </svg>
        </div>

        <div className="relative w-full aspect-square">
          <img
            alt="A circular, black and white portrait photo of a man with short, dark hair looking up and to the side, on a light gray background."
            className="rounded-full w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAY_TkiILVoihaeGhhgLxe9V3kRRzgbEhcEmsuBIagM_fZIANVM-Z_uC_zQpvieDGmrbUEFKy2XAx0IZTqGTrWEJVTo2JE7EmrVSI4bovmqFQSUKhHhceezw-j4dePY71pfEaQz91U0zLAefRYas9TJEG1roKqMsHxZYv7zBk94VirIeonH1d5pWkC92GtYaJdfRz6T5ecddkXoiv-HpzjOu00J8Ftulb_rculfRre9g2LRfylUiIypsPWCUnktDvg1fGdSkNqMrvc"
          />
        </div>
      </div>
    </section>
  );
}