import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react'; // Icon for the close button

// --- DATA ---
// Updated "Volatile" project to include a video source
const projects = [
  {
    title: 'Dispersion',
    description: 'A special showcase of our most ambitious projects, presented at the prestigious Cannes Film Festival. A journey through our latest cinematic innovations and storytelling.',
    imageSrc: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
  },
  {
    title: "Dominic's Purse",
    description: 'An unlikely hero finds a mysterious purse that leads him on a city-wide adventure of a lifetime.',
    imageSrc: 'https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
  },
  {
    title: 'Volatile',
    description: '12 stories. 12 realities. One volatile truth! An AI-animated anthology series. Click to watch the teaser.',
    imageSrc: 'https://images.unsplash.com/photo-1677756119517-756a188d2d9b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
    // ADDED a video source for this project
    videoSrc: 'https://assets.mixkit.co/videos/preview/mixkit-futuristic-scenery-with-a-sundial-34752-large.mp4',
  },
  {
    title: 'Project X',
    description: 'A classified operation, a rogue agent, and a conspiracy that goes to the very top. In this high-octane thriller, the truth is the first casualty.',
    imageSrc: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
  },
  {
    title: 'Upcoming Film 1',
    description: "Details are currently under wraps, but prepare for a gripping science-fiction epic that will challenge your perception of reality and the cosmos.",
    imageSrc: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
  },
];

// --- MODAL COMPONENT ---
// This new component will display the video in a popup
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


// --- MAIN COMPONENT ---
export default function ProjectsShowcase() {
  const [selectedProject, setSelectedProject] = useState(projects[1]);
  // State to manage the modal
  const [modalProject, setModalProject] = useState(null);

  const handleProjectClick = (project) => {
    // If project has a video, open the modal
    if (project.videoSrc) {
      setModalProject(project);
    } else {
      // Otherwise, just update the background and text
      setSelectedProject(project);
    }
  };

  const handleCloseModal = () => {
    setModalProject(null);
  };

  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
    exit: { opacity: 0, y: -20, transition: { duration: 0.3, ease: "easeIn" } }
  };

  return (
    <>
      <main className="relative flex flex-col lg:flex-row w-full min-h-screen bg-black text-white font-sans overflow-x-hidden">
        {/* Background Image Section */}
        <AnimatePresence>
          <motion.div
            key={selectedProject.title}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.8, ease: 'easeInOut' } }}
            exit={{ opacity: 0 }}
          >
            <img
              src={selectedProject.imageSrc}
              alt={`${selectedProject.title} background`}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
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
              <motion.p variants={textVariants} initial="hidden" animate="visible" exit="exit" className="text-gray-300 text-base md:text-lg max-w-xl leading-relaxed">
                {selectedProject.description}
              </motion.p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right Panel: Navigation List */}
        <div className="relative z-10 w-full lg:w-2/5 flex flex-col justify-center items-center lg:items-start p-6 sm:p-8 lg:p-16">
          <ul className="space-y-7 w-full max-w-sm lg:max-w-none text-center lg:text-left">
            {projects.map((project) => (
              <li
                key={project.title}
                className="relative cursor-pointer"
                onClick={() => handleProjectClick(project)} // Updated onClick handler
              >
                <motion.span className="text-2xl font-medium" animate={{ color: selectedProject.title === project.title ? '#FFFFFF' : '#6b7280' }} whileHover={{ color: '#FFFFFF',cursor:'pointer' }} transition={{ duration: 0.3 }}>
                  {project.title}
                </motion.span>
                {selectedProject.title === project.title && (
                  <motion.div className="absolute -left-8 top-0 h-full w-1 bg-indigo-500 hidden lg:block" layoutId="active-project-line" transition={{ type: 'spring', stiffness: 300, damping: 30 }} />
                )}
              </li>
            ))}
          </ul>
        </div>
      </main>

      {/* Render the modal with animation when a modalProject is set */}
      <AnimatePresence>
        {modalProject && <ProjectModal project={modalProject} onClose={handleCloseModal} />}
      </AnimatePresence>
    </>
  );
}