import React, { useState } from 'react';
import { User, Mail, Phone, MessageSquare, Send, Sparkles, MessageCircle } from 'lucide-react';

interface FormData {
  name: string;
  email: string;
  phone: string;
  experience: string;
  message: string;
}

const RegistrationForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    experience: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // For Netlify Forms, the form will be automatically handled
    // For Google Sheets integration, you can add Zapier webhook here
    try {
      // If you want to add Google Sheets integration via Zapier:
      // const zapierWebhookUrl = 'YOUR_ZAPIER_WEBHOOK_URL';
      // await fetch(zapierWebhookUrl, {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(formData)
      // });
      
      // Simulate processing time
      await new Promise(resolve => setTimeout(resolve, 1500));
      setIsSubmitting(false);
      setIsSubmitted(true);
    } catch (error) {
      console.error('Form submission error:', error);
      setIsSubmitting(false);
      // Handle error state here if needed
    }
  };

  if (isSubmitted) {
    return (
      <section id="register" className="py-20 bg-gradient-to-br from-sage-50 to-blue-50">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <div className="bg-white rounded-3xl p-12 shadow-xl border border-sage-100">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-3xl text-sage-900 font-light mb-4">Registration Confirmed</h3>
            <p className="text-sage-600 text-lg leading-relaxed mb-8">
              Thank you for joining us! You'll receive a confirmation email shortly with all the details you need for your meditation session.
            </p>
            <button 
              onClick={() => {
                setIsSubmitted(false);
                setFormData({
                  name: '',
                  email: '',
                  phone: '',
                  experience: '',
                  message: ''
                });
              }}
              className="text-sage-600 hover:text-sage-800 underline font-medium"
            >
              Register another person
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="register" className="py-20 bg-gradient-to-br from-sage-50 to-blue-50">
      <div className="max-w-2xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl text-sage-900 font-light mb-6">
            Join Our Session
          </h2>
          <p className="text-xl text-sage-600 leading-relaxed">
            Reserve your space in our upcoming meditation session. All experience levels welcome.
          </p>
        </div>

        <form 
          name="meditation-registration"
          method="POST"
          data-netlify="true"
          data-netlify-honeypot="bot-field"
          onSubmit={handleSubmit} 
          className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-sage-100"
        >
          {/* Honeypot field for spam protection */}
          <div style={{ display: 'none' }}>
            <label>
              Don't fill this out if you're human: <input name="bot-field" />
            </label>
          </div>
          
          {/* Hidden input for Netlify Forms */}
          <input type="hidden" name="form-name" value="meditation-registration" />
          
          <div className="space-y-6">
            {/* Name Field */}
            <div>
              <label htmlFor="name" className="flex items-center text-sage-700 font-medium mb-3">
                <User className="w-5 h-5 mr-2 text-sage-500" />
                Full Name *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-4 border border-sage-200 rounded-xl focus:ring-2 focus:ring-sage-300 focus:border-transparent transition-all duration-200 text-sage-900 placeholder-sage-400"
                placeholder="Enter your full name"
              />
            </div>

            {/* Email Field */}
            <div>
              <label htmlFor="email" className="flex items-center text-sage-700 font-medium mb-3">
                <Mail className="w-5 h-5 mr-2 text-sage-500" />
                Email Address *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-4 border border-sage-200 rounded-xl focus:ring-2 focus:ring-sage-300 focus:border-transparent transition-all duration-200 text-sage-900 placeholder-sage-400"
                placeholder="your.email@example.com"
              />
            </div>

            {/* Phone Field */}
            <div>
              <label htmlFor="phone" className="flex items-center text-sage-700 font-medium mb-3">
                <Phone className="w-5 h-5 mr-2 text-sage-500" />
                Phone Number
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-4 border border-sage-200 rounded-xl focus:ring-2 focus:ring-sage-300 focus:border-transparent transition-all duration-200 text-sage-900 placeholder-sage-400"
                placeholder="(555) 123-4567"
              />
            </div>

            {/* Experience Level */}
            <div>
              <label htmlFor="experience" className="flex items-center text-sage-700 font-medium mb-3">
                <Sparkles className="w-5 h-5 mr-2 text-sage-500" />
                Meditation Experience
              </label>
              <select
                id="experience"
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                className="w-full px-4 py-4 border border-sage-200 rounded-xl focus:ring-2 focus:ring-sage-300 focus:border-transparent transition-all duration-200 text-sage-900"
              >
                <option value="">Select your experience level</option>
                <option value="beginner">Complete Beginner</option>
                <option value="some">Some Experience</option>
                <option value="regular">Regular Practitioner</option>
                <option value="advanced">Advanced Practitioner</option>
              </select>
            </div>

            {/* Message Field */}
            <div>
              <label htmlFor="message" className="flex items-center text-sage-700 font-medium mb-3">
                <MessageSquare className="w-5 h-5 mr-2 text-sage-500" />
                Additional Notes or Questions
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                className="w-full px-4 py-4 border border-sage-200 rounded-xl focus:ring-2 focus:ring-sage-300 focus:border-transparent transition-all duration-200 text-sage-900 placeholder-sage-400 resize-none"
                placeholder="Any special accommodations, questions, or comments..."
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-sage-600 text-white py-4 px-8 rounded-xl font-medium text-lg hover:bg-sage-700 focus:ring-4 focus:ring-sage-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center"
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mr-3"></div>
                  Submitting...
                </>
              ) : (
                <>
                  <Send className="w-5 h-5 mr-3" />
                  Complete Registration
                </>
              )}
            </button>
          </div>

          <p className="text-sm text-sage-500 text-center mt-6">
            By registering, you agree to receive event updates and confirmations via email.
          </p>
        </form>
      </div>
    </section>
  );
};

export default RegistrationForm;