import React from 'react';

const logos = [
  { name: 'Saregama', src: '/assets/saregama.png' },
  { name: 'Reliance', src: '/assets/reliance.png' },
  { name: 'Excel Ent.', src: '/assets/excel.png' },
  { name: 'Red Chillies', src: '/assets/redchillies.png' },
  { name: 'WAVES Summit', src: '/assets/waves.png' },
  { name: 'Dalip Tahil', src: '/assets/dalip.png' },
  { name: 'Kalees', src: '/assets/kalees.png' },
  { name: 'Incube8', src: '/assets/incube8.png' },
  { name: 'Adarsh Telemedia', src: '/assets/adarsh.png' },
  { name: 'Dharma', src: '/assets/Dharma_productions.jpg' }, // Placeholder, add actual file
];

export default function Marquee() {
  return (
    <section className="bg-black py-12 text-white">
      <div className="flex overflow-x-auto scrollbar-hide px-6 space-x-12">
        {logos.map((logo, index) => (
          <div
            key={index}
            className="min-w-[120px] flex flex-col items-center justify-center"
          >
            <div className="h-[80px] w-[120px] flex items-center justify-center grayscale hover:grayscale-0 transition duration-300 opacity-60 hover:opacity-100">
              <img
                src={logo.src}
                alt={logo.name}
                className="h-full max-w-full object-contain"
              />
            </div>
            <div className="mt-2 text-center w-full text-sm font-medium">
              {logo.name}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
