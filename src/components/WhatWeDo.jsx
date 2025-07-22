import React from 'react';
import ReactGA from 'react-ga4';
 

import './WhatWeDo.css'; // Make sure to create and import the CSS file

const services = [
  { title: 'IndieShots', icon: 'assets/IND.png' },
  { title: 'AI Avatars & Motion Capture', icon: 'assets/AIavatar.png' },
  { title: 'Foundational Models & VFX Pipelines', icon: 'assets/VFX.png'  },
  { title: 'Creative Education & Labs', icon: 'assets/CEL.png'  },
];

export default function WhatWeDo() {
  return (
    <section className="fancy-section-what-we-do">
      {/* Animated Aurora Background Elements */}
      <div className="aurora-bg">
        <div className="aurora-dot aurora-dot-1"></div>
        <div className="aurora-dot aurora-dot-2"></div>
        <div className="aurora-dot aurora-dot-3"></div>
      </div>
      
      <div className="content-wrapper">
        <h2 className="fancy-heading">What We Do</h2>
        <p className="fancy-subheading">
          Empowering the future of filmmaking with intelligent tools and creative workflows
        </p>

        <div className="fancy-card-interaction-wrapper">
          {/* The central trigger element */}
          <div className="fancy-card-hover-trigger">
            {/* 2. Replaced the emoji with your imported logo image */}
             <img 
              src="assets/SpinnerLogo.png" 
              alt="Interactive trigger icon" 
              className="trigger-icon" 
            />

          </div>

          {/* Dynamically generated service cards */}
          {services.map((service, index) => (
            <div
              key={service.title}
              className={`fancy-service-card card-${index + 1}`}
              onClick={() => {
                ReactGA.event({
                  category: 'Card',
                  action: 'Clicked',
                  label: service.title
                });
                if (service.title === 'IndieShots') {
                  ReactGA.event({ category: 'Form', action: 'Clicked Google Form', label: 'IndieShots Card' });
                  window.open('https://docs.google.com/forms/d/e/1FAIpQLSdyTE7GXksNo6UbZWfq30biHkxUUQkYbTKNrHK8pTU3KXN1kg/viewform?usp=dialog', '_blank', 'noopener,noreferrer');
                } else if (service.title === 'AI Avatars & Motion Capture' || service.title === 'Foundational Models & VFX' || service.title === 'Foundational Models & VFX Pipelines') {
                  ReactGA.event({ category: 'Mailto', action: 'Clicked Mailto', label: service.title });
                  const subject = encodeURIComponent(`Inquiry about ${service.title} services`);
                  const body = encodeURIComponent(`Hi Shashwat,\n\nI'm interested in learning more about your ${service.title} services.\n\nBest regards,\n[Your Name]`);
                  window.open(`mailto:shashwat@theindierise.com?subject=${subject}&body=${body}`, '_blank');
                } else if (service.title === 'Creative Education & Labs') {
                  ReactGA.event({ category: 'Outbound', action: 'Clicked NPTEL Workshop', label: service.title });
                  window.open('https://elearn.nptel.ac.in/shop/iit-workshops/ongoing/ai-powered-content-creation-filmmaking-from-imagination-to-execution-batch-2/?v=c86ee0d9d7ed', '_blank', 'noopener,noreferrer');
                }
              }}
            >
              <div className="card-content">
                <div className="fancy-card-icon">
                    <img src={service.icon} alt={service.title} className="service-icon-img" />
                </div>
                <h3 className="fancy-card-title">{service.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}