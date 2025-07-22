import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Instagram } from 'lucide-react'; 
import ReactGA from 'react-ga4';

const projects = [
  {
    title: 'Dispersion',
    description: 'A special showcase of our most ambitious projects, presented at the prestigious Cannes Film Festival. A journey through our latest cinematic innovations and storytelling.',
    videoSrc: 'https://res.cloudinary.com/dp8y0e77p/video/upload/v1752158313/Spot_1_Dispersion_ushrmt.mp4',
    imageSrc: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
    links: [
      {
        type: 'imdb',
        url: 'https://www.imdb.com/title/tt33312082/?ref_=nv_sr_srsg_0_tt_8_nm_0_in_0_q_Dispersion',
        icon: ExternalLink,
        label: 'IMDb'
      }
    ]
  },
  {
    title: "Dominic and The Ladies' Purse",
    description: 'An unlikely hero finds a mysterious purse that leads him on a city-wide adventure of a lifetime.',
    imageSrc: 'https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
    videoSrc: 'https://res.cloudinary.com/dp8y0e77p/video/upload/v1752162004/Dominic_and_The_Ladies_Purse_Official_Trailer___Mammootty___Gautham_Vasudev_Menon___MammoottyKampany_agxa5f.mp4',
    links: [
      {
        type: 'imdb',
        url: 'https://www.imdb.com/title/tt32887317/?ref_=nv_sr_srsg_0_tt_8_nm_0_in_0_q_dominic%2520and%2520the%2520',
        icon: ExternalLink,
        label: 'IMDb'
      }
    ]
  },
  {
    title: 'Volatile',
    description: '12 stories. 12 realities. One volatile truth! An AI-animated anthology series. Click to watch the teaser.',
    imageSrc: 'https://images.unsplash.com/photo-1677756119517-756a188d2d9b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
    videoSrc: 'https://res.cloudinary.com/dp8y0e77p/video/upload/v1751993910/AnnouncementTeaserFinalCut-v2_powhfv.mp4',
    links: [
      {
        type: 'imdb',
        url: 'https://www.imdb.com/title/tt37541579/',
        icon: ExternalLink,
        label: 'IMDb'
      },
      {
        type: 'instagram',
        url: 'https://www.instagram.com/theindierise',
        icon: Instagram,
        label: 'Instagram'
      }
    ]
  },
  {
    title: 'DHADAK 2',
    description: 'Official trailer for DHADAK 2 starring Siddhant Chaturvedi, Triptii Dimri, and Shazia Iqbal. Experience the next chapter in this acclaimed series.',
    videoSrc: 'https://res.cloudinary.com/dp8y0e77p/video/upload/v1752299480/DHADAK_2_-_OFFICIAL_TRAILER___Siddhant_Chaturvedi___Triptii_Dimri___Shazia_Iqbal___1st_August_zzvrh1.mp4',
    imageSrc: '',
    links: [
      {
        type: 'imdb',
        url: 'https://www.imdb.com/title/tt13451410/?ref_=nv_sr_srsg_3_tt_7_nm_0_in_0_q_Dhadak%2520',
        icon: ExternalLink,
        label: 'IMDb'
      }
    ]
  },
];

function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 bg-black/90 backdrop-blur-sm flex justify-center items-center z-50 p-4"
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl bg-black border border-white/10 rounded-2xl shadow-2xl overflow-hidden"
      >
        <div className="bg-black/50 aspect-video">
          <video src={project.videoSrc} controls autoPlay className="w-full h-full object-contain" />
        </div>
        <div className="p-6">
          <h2 className="text-2xl font-bold text-indigo-400 mb-2">{project.title}</h2>
          <p className="text-white/80 text-sm">{project.description}</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.1, rotate: 90 }}
          whileTap={{ scale: 0.9 }}
          onClick={onClose}
          className="absolute top-4 right-4 text-white bg-indigo-600 hover:bg-indigo-500 w-9 h-9 rounded-full flex items-center justify-center"
          aria-label="Close modal"
        >
          <X size={20} />
        </motion.button>
      </motion.div>
    </motion.div>
  );
}

export default function ProjectsShowcase() {
  const [selectedProject, setSelectedProject] = useState(projects[0]);
  const [currentProjectIndex, setCurrentProjectIndex] = useState(0);
  const sectionRef = useRef(null);

  const handleProjectHover = (project) => {
    setSelectedProject(project);
    setCurrentProjectIndex(projects.findIndex(p => p.title === project.title));
  };

  const handleWheel = (e) => {
    e.preventDefault();
    
    const scrollThreshold = 20; // Back to original threshold
    const scrollAmount = Math.abs(e.deltaY);
    
    if (scrollAmount < scrollThreshold) {
      // Small scroll - change projects
      if (e.deltaY > 0) {
        // Scroll down - next project
        const nextIndex = Math.min(currentProjectIndex + 1, projects.length - 1);
        setCurrentProjectIndex(nextIndex);
        setSelectedProject(projects[nextIndex]);
      } else {
        // Scroll up - previous project
        const prevIndex = Math.max(currentProjectIndex - 1, 0);
        setCurrentProjectIndex(prevIndex);
        setSelectedProject(projects[prevIndex]);
      }
    } else {
      // Large scroll - let page scroll
      window.scrollBy(0, e.deltaY);
    }
  };

  useEffect(() => {
    const section = sectionRef.current;
    if (section) {
      section.addEventListener('wheel', handleWheel, { passive: false });
    }

    return () => {
      if (section) {
        section.removeEventListener('wheel', handleWheel);
      }
    };
  }, [currentProjectIndex]);

  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: "easeOut" } },
    exit: { opacity: 0, y: -20, transition: { duration: 0.2, ease: "easeIn" } }
  };

  return (
    <>
      <main ref={sectionRef} className="relative flex flex-col lg:flex-row w-full min-h-screen bg-black text-white font-sans overflow-x-hidden">
        {/* Background Image/Video Section */}
        <AnimatePresence>
          <motion.div
            key={selectedProject.title}
            className="absolute left-0 w-full h-full"
            style={{
              top: 0,
              height: '100%',
              zIndex: 0,
              pointerEvents: 'none',
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.3, ease: 'easeInOut' } }}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
          >
            {selectedProject.videoSrc ? (
              <video
                src={selectedProject.videoSrc}
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                className="w-full h-full object-cover"
                style={{}}
                onPlay={() => ReactGA.event({ category: 'Video', action: 'Play', label: selectedProject.title })}
                onPause={() => ReactGA.event({ category: 'Video', action: 'Pause', label: selectedProject.title })}
                onEnded={() => ReactGA.event({ category: 'Video', action: 'Ended', label: selectedProject.title })}
              />
            ) : (
              <img
                src={selectedProject.imageSrc}
                alt={`${selectedProject.title} background`}
                className="w-full h-full object-cover"
                loading="eager"
                style={{}}
              />
            )}
          </motion.div>
        </AnimatePresence>
        
        {/* Left Panel: Content Details */}
        <div className="relative z-10 w-full lg:w-3/5 flex flex-col justify-center p-6 sm:p-8 lg:p-16">
          <p className="text-indigo-400 text-lg mb-6">Stories We've Brought to Life</p>
          <AnimatePresence mode="wait">
            <motion.div key={selectedProject.title}>
              <motion.h1 variants={textVariants} initial="hidden" animate="visible" exit="exit" className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
                {selectedProject.title}
              </motion.h1>
              <motion.p variants={textVariants} initial="hidden" animate="visible" exit="exit" className="text-gray-300 text-base md:text-lg max-w-xl leading-relaxed mb-6">
                {selectedProject.description}
              </motion.p>
              
              {/* Social Media Links */}
              {selectedProject.links && selectedProject.links.length > 0 && (
                <motion.div 
                  variants={textVariants} 
                  initial="hidden" 
                  animate="visible" 
                  exit="exit"
                  className="flex gap-4"
                >
                  {selectedProject.links.map((link, index) => {
                    const IconComponent = link.icon;
                    return (
                      <motion.a
                        key={index}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-indigo-400 hover:text-indigo-300 transition-colors duration-300"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => ReactGA.event({ category: 'Outbound', action: 'Click', label: `${selectedProject.title} - ${link.label}` })}
                      >
                        <IconComponent size={20} />
                        <span className="text-sm font-medium">{link.label}</span>
                      </motion.a>
                    );
                  })}
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right Panel: Navigation List */}
        <div className="relative z-10 w-full lg:w-2/5 flex flex-col justify-center items-center lg:items-start p-6 sm:p-8 lg:p-16">
          <ul className="space-y-7 w-full max-w-sm lg:max-w-none text-center lg:text-left">
            {projects.map((project, index) => (
              <li
                key={project.title}
                className="relative cursor-pointer"
                onMouseEnter={() => handleProjectHover(project)}
              >
                <motion.span 
                  className="text-2xl font-medium" 
                  animate={{ 
                    color: selectedProject.title === project.title ? '#FFFFFF' : '#6b7280' 
                  }} 
                  whileHover={{ color: '#FFFFFF', cursor: 'pointer' }} 
                  transition={{ duration: 0.2 }}
                >
                  {project.title}
                </motion.span>
                {selectedProject.title === project.title && (
                  <motion.div 
                    className="absolute -left-8 top-0 h-full w-1 bg-indigo-500 hidden lg:block" 
                    layoutId="active-project-line" 
                    transition={{ type: 'spring', stiffness: 500, damping: 50 }} 
                  />
                )}
              </li>
            ))}
          </ul>
        </div>
      </main>
    </>
  );
}
