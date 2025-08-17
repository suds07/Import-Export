import React from 'react';
import { Clock, Shield, Globe, Users, Award, Zap } from 'lucide-react';

export default function WhyChooseUs() {
  const advantages = [
    {
      icon: Clock,
      title: 'Timely Delivery',
      description: 'Consistent on-time deliveries with real-time tracking and proactive communication.',
      stat: '98%'
    },
    {
      icon: Shield,
      title: 'Quality Guarantee',
      description: 'Rigorous quality control processes ensuring every shipment meets international standards.',
      stat: '100%'
    },
    {
      icon: Globe,
      title: 'Global Network',
      description: 'Extensive network across 50+ countries with local expertise in each market.',
      stat: '50+'
    },
    {
      icon: Users,
      title: 'Expert Team',
      description: 'Experienced professionals with deep knowledge of international trade regulations.',
      stat: '10+'
    },
    {
      icon: Award,
      title: 'Certified Excellence',
      description: 'ISO certified processes and internationally recognized quality standards.',
      stat: 'ISO'
    },
    {
      icon: Zap,
      title: 'Fast Processing',
      description: 'Streamlined processes for quick turnaround times without compromising quality.',
      stat: '24h'
    }
  ];

  return (
    <section id="why-us" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose GlobalTrade Exports</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our commitment to excellence and customer satisfaction sets us apart in the competitive 
            world of international trade.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {advantages.map((advantage, index) => (
            <div
              key={index}
              className="text-center p-8 rounded-xl bg-gradient-to-br from-gray-50 to-white border border-gray-100 hover:shadow-lg transition-all duration-300"
            >
              <div className="bg-blue-100 p-4 rounded-full w-20 h-20 mx-auto mb-6 flex items-center justify-center">
                <advantage.icon className="h-10 w-10 text-blue-700" />
              </div>
              
              <div className="text-3xl font-bold text-blue-700 mb-2">{advantage.stat}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{advantage.title}</h3>
              <p className="text-gray-600 leading-relaxed">{advantage.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-blue-700 to-emerald-700 rounded-2xl p-12 text-white text-center">
          <h3 className="text-3xl font-bold mb-4">Ready to Expand Your Global Reach?</h3>
          <p className="text-xl mb-8 opacity-90">
            Join hundreds of satisfied clients who trust us with their international export needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-700 hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold transition-all duration-300">
              Start Your Export Journey
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-blue-700 px-8 py-4 rounded-lg font-semibold transition-all duration-300">
              Schedule Consultation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}