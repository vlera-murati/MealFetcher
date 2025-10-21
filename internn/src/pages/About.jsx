import React from "react";

export default function About() {
  return (
    <section className=" text-white pt-32 pb-16">
      <div className="max-w-4xl mx-auto px-6 text-center">
        {/* Logo / Foto */}
        <img
          src="./src/images/CyberAcademy.png"
          alt="CyberAcademy Logo"
          className="w-32 h-32 mx-auto mb-6 object-contain"
        />

        {/* Titulli */}
        <h1 className="text-3xl md:text-4xl font-bold mb-4 text-black">
          About CyberAcademy
        </h1>

        {/* Përshkrimi */}
        <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
          CyberAcademy is your gateway to mastering cybersecurity and web development. 
          Our courses are designed to give you real-world skills quickly and effectively, 
          whether you’re starting fresh or upgrading your career.
        </p>
      </div>
    </section>
  );
}
