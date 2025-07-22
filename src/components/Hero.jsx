import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import ReactGA from 'react-ga4';

export default function Hero() {
  const canvasRef = useRef(null);
  const [showShowReel, setShowShowReel] = useState(false);

  const handleShowReelClick = () => {
    ReactGA.event({
      category: 'Button',
      action: 'Clicked Watch Show Reel',
      label: 'Hero Section'
    });
    setShowShowReel(true);
  };

  const handleCloseShowReel = () => {
    setShowShowReel(false);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !canvas.getContext) return;

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let nodes = [];
    const nodeCount = 50;
    const mouse = { x: null, y: null };

    // Define the protected area to keep nodes away from logo and text
    // Adjust these values depending on your layout
    const protectedArea = {
      x: canvas.width / 2 - 200,
      y: canvas.height / 2 - 150,
      width: 400,
      height: 300,
    };

    class Node {
      constructor() {
        // Generate random x, y but outside the protected area
        let x, y;
        do {
          x = Math.random() * canvas.width;
          y = Math.random() * canvas.height;
        } while (
          x > protectedArea.x &&
          x < protectedArea.x + protectedArea.width &&
          y > protectedArea.y &&
          y < protectedArea.y + protectedArea.height
        );

        this.x = x;
        this.y = y;
        this.size = Math.random() * 3 + 2;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.speedY = Math.random() * 0.5 - 0.25;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        // Bounce off edges
        if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;

        // Prevent nodes from entering protected area: simple repel
        if (
          this.x > protectedArea.x &&
          this.x < protectedArea.x + protectedArea.width &&
          this.y > protectedArea.y &&
          this.y < protectedArea.y + protectedArea.height
        ) {
          // Push node out horizontally or vertically
          if (this.x - protectedArea.x < protectedArea.width / 2) {
            this.x = protectedArea.x - this.size;
            this.speedX = -Math.abs(this.speedX);
          } else {
            this.x = protectedArea.x + protectedArea.width + this.size;
            this.speedX = Math.abs(this.speedX);
          }
          if (this.y - protectedArea.y < protectedArea.height / 2) {
            this.y = protectedArea.y - this.size;
            this.speedY = -Math.abs(this.speedY);
          } else {
            this.y = protectedArea.y + protectedArea.height + this.size;
            this.speedY = Math.abs(this.speedY);
          }
        }
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = 'white';
        ctx.fill();
      }
    }

    const initNodes = () => {
      nodes = [];
      for (let i = 0; i < nodeCount; i++) {
        nodes.push(new Node());
      }
    };

    const connectNodes = () => {
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < 150) {
            const opacity = 1 - distance / 150;
            ctx.strokeStyle = `rgba(255, 255, 255, ${opacity})`;
            ctx.lineWidth = 0.3;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }
    };

    const animate = () => {
      ctx.fillStyle = 'black';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      nodes.forEach((node) => {
        node.update();
        node.draw();
      });

      connectNodes();
      requestAnimationFrame(animate);
    };

    initNodes();
    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

      // Update protected area on resize
      protectedArea.x = canvas.width / 2 - 200;
      protectedArea.y = canvas.height / 2 - 150;

      initNodes();
    };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <section className="relative w-full h-screen overflow-hidden bg-black text-white flex flex-col items-center justify-center px-4">
      <canvas
        ref={canvasRef}
        className="absolute top-0 left-0 w-full h-full z-0"
      />
      <div className="relative z-10 text-center max-w-lg">
        <img
          src="/MainLogo(W).png"
          alt="IndieRise"
          className="w-40 h-auto mx-auto mb-8"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/160';
          }}
        />
        <h1 className="text-6xl font-semibold mb-4 tracking-wider">IndieRise</h1>
        <p className="text-xl text-gray-400 mb-10">Reimagining Storytelling with AI</p>
        <div className="flex flex-wrap justify-center gap-6">
          <a 
            href="https://docs.google.com/forms/d/e/1FAIpQLSdyTE7GXksNo6UbZWfq30biHkxUUQkYbTKNrHK8pTU3KXN1kg/viewform?usp=dialog"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-white px-8 py-3 text-lg rounded hover:bg-white hover:text-black transition"
            onClick={() => ReactGA.event({ category: 'Form', action: 'Clicked Google Form', label: 'IndieShots Hero' })}
          >
            EXPLORE INDIESHOTS
          </a>
          <button 
            onClick={handleShowReelClick}
            className="border border-white px-8 py-3 text-lg rounded hover:bg-white hover:text-black transition"
          >
            WATCH SHOW REEL
          </button>
        </div>
      </div>

      {/* Show Reel Modal */}
      <AnimatePresence>
        {showShowReel && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleCloseShowReel}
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
                <video 
                  src="https://res.cloudinary.com/dp8y0e77p/video/upload/v1752168658/Action_Promo_showcase_1_yttr1u.mp4"
                  controls 
                  autoPlay 
                  className="w-full h-full object-contain" 
                  onPlay={() => ReactGA.event({ category: 'Video', action: 'Play', label: 'Show Reel' })}
                  onPause={() => ReactGA.event({ category: 'Video', action: 'Pause', label: 'Show Reel' })}
                  onEnded={() => ReactGA.event({ category: 'Video', action: 'Ended', label: 'Show Reel' })}
                />
              </div>
              <div className="p-6">
                <h2 className="text-2xl font-bold text-indigo-400 mb-2">Action Promo Showcase</h2>
                <p className="text-white/80 text-sm">Experience our latest cinematic innovations and storytelling breakthroughs.</p>
              </div>
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleCloseShowReel}
                className="absolute top-4 right-4 text-white bg-indigo-600 hover:bg-indigo-500 w-9 h-9 rounded-full flex items-center justify-center"
                aria-label="Close modal"
              >
                <X size={20} />
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
