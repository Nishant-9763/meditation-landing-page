import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-sage-900 text-sage-100 py-16">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <h3 className="text-3xl font-light mb-4">Stay Connected</h3>
          <p className="text-sage-300 text-lg">
            Questions about our meditation sessions? We're here to help.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 bg-sage-800 rounded-full flex items-center justify-center mb-4">
              <Mail className="w-6 h-6 text-sage-300" />
            </div>
            <h4 className="font-medium mb-2">Email Us</h4>
            <p className="text-sage-300">hello@meditation.com</p>
          </div>
          
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 bg-sage-800 rounded-full flex items-center justify-center mb-4">
              <Phone className="w-6 h-6 text-sage-300" />
            </div>
            <h4 className="font-medium mb-2">Call Us</h4>
            <p className="text-sage-300">(555) 123-4567</p>
          </div>
          
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 bg-sage-800 rounded-full flex items-center justify-center mb-4">
              <MapPin className="w-6 h-6 text-sage-300" />
            </div>
            <h4 className="font-medium mb-2">Visit Us</h4>
            <p className="text-sage-300">123 Peaceful Way<br />Meditation City, MC 12345</p>
          </div>
        </div>
        
        <div className="text-center mt-12 pt-8 border-t border-sage-800">
          <p className="text-sage-400">
            © 2025 Meditation Classes. All rights reserved. | Designed with mindfulness in mind.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;