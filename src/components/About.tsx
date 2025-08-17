import React from 'react';
import { Users, Award, Globe2, CheckCircle } from 'lucide-react';

export default function About() {
  const stats = [
    { icon: Globe2, number: '50+', label: 'Countries Reached', color: 'text-blue-700' },
    { icon: Award, number: '1000+', label: 'Successful Exports', color: 'text-emerald-700' },
    { icon: Users, number: '500+', label: 'Satisfied Clients', color: 'text-orange-700' }
  ];

  const features = [
    'Comprehensive export documentation',
    'Quality control and inspection',
    'Logistics coordination',
    'Customs clearance assistance',
    'Market research and analysis',
    'Competitive pricing strategies'
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">About GlobalTrade Exports</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            With over a decade of experience in international trade, we've built our reputation 
            on reliability, quality, and exceptional service in export operations.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Export Expertise</h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                As dedicated exporters, we focus exclusively on facilitating international trade 
                for businesses looking to expand their global reach. Our team understands the 
                complexities of export regulations, documentation, and logistics across multiple markets.
              </p>
              <p className="text-gray-600 leading-relaxed">
                We partner with reliable suppliers and maintain strict quality standards to ensure 
                that every shipment meets international requirements and exceeds client expectations.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-emerald-600 flex-shrink-0" />
                  <span className="text-gray-700 text-sm">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <img
              src="https://images.pexels.com/photos/1112048/pexels-photo-1112048.jpeg"
              alt="Professional export team at work"
              className="rounded-2xl shadow-xl w-full h-80 object-cover"
            />

            <div className="grid grid-cols-3 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="text-center p-6 bg-gray-50 rounded-xl">
                  <stat.icon className={`h-8 w-8 mx-auto mb-3 ${stat.color}`} />
                  <div className={`text-3xl font-bold ${stat.color} mb-1`}>{stat.number}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}