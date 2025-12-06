import React from "react";

export default function About() {
  return (
    <>
      <h1 className="text-huge font-black text-brand-dark tracking-tighter" data-purpose="section-title">
        About me<span className="text-brand-purple">.</span>
      </h1>

      <div className="flex mt-8 items-center" data-purpose="description-block">
        <div aria-hidden="true" className="w-2.5 h-auto self-stretch bg-brand-purple mr-8"></div>
        <p className="text-intro text-brand-dark" data-purpose="bio-text">
          Developing beautiful and <strong className="font-black">functional</strong> websites is what I love doing, and that's why I <strong className="font-black">give my all in every new challenge.</strong>
        </p>
      </div>
    </>
  );
}