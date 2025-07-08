import React from 'react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer-section">
      <div className="footer-content">
        <div className="footer-info">
          <p><strong>Address:</strong><br />
            C/O IIT M Research Park,<br />
            1FA, 1st Floor, Kanagam Road,<br />
            TTTI Taramani, Chennai 600113
          </p>
        </div>
        <div className="footer-map">
          <iframe
            title="IndieRise Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.69757536702!2d80.24058287514225!3d12.991184814448523!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52670383eb5eb5%3A0x1af6a65b4d0d1f44!2sINDIERISE%20RESEARCH%20LABS%20PRIVATE%20LIMITED!5e0!3m2!1sen!2sin!4v1751986566361!5m2!1sen!2sin"
            width="100%"
            height="200"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} IndieRise Research Labs Pvt. Ltd. All rights reserved.</p>
      </div>
    </footer>
  );
}
