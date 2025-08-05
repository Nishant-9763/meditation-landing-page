import React from 'react';
import { Heart, Users, Sparkles } from 'lucide-react';

const About: React.FC = () => {
  const benefits = [
    {
      icon: Heart,
      title: "Reduce Stress",
      description: "Learn techniques to manage daily stress and find inner calm through mindful breathing and awareness practices."
    },
    {
      icon: Users,
      title: "Connect with Community",
      description: "Join a supportive group of like-minded individuals on their journey toward greater peace and self-awareness."
    },
    {
      icon: Sparkles,
      title: "Enhance Well-being",
      description: "Develop lasting habits that improve your mental clarity, emotional balance, and overall quality of life."
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl text-sage-900 font-light mb-6">
            Why Meditation?
          </h2>
          <p className="text-xl text-sage-600 max-w-3xl mx-auto leading-relaxed">
            In our fast-paced world, taking time for stillness and reflection isn't just beneficial—it's essential. 
            Our guided sessions provide a sanctuary for your mind and spirit.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div 
              key={index}
              className="text-center p-8 rounded-2xl bg-sage-50 hover:bg-sage-100 transition-colors duration-300 group"
            >
              <div className="w-16 h-16 bg-sage-200 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-sage-300 transition-colors duration-300">
                <benefit.icon className="w-8 h-8 text-sage-700" />
              </div>
              <h3 className="text-xl text-sage-800 font-medium mb-4">{benefit.title}</h3>
              <p className="text-sage-600 leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;