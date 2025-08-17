import React from 'react';
import { Package, FileText, Truck, Shield, BarChart3, Headphones } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Package,
      title: 'Product Sourcing & Export',
      description: 'Expert sourcing of quality products from verified suppliers for international markets.',
      features: ['Quality verification', 'Competitive pricing', 'Bulk order management']
    },
    {
      icon: FileText,
      title: 'Export Documentation',
      description: 'Complete handling of all export documentation and regulatory compliance.',
      features: ['Certificates of origin', 'Export licenses', 'Commercial invoices']
    },
    {
      icon: Truck,
      title: 'Logistics & Shipping',
      description: 'End-to-end logistics solutions for safe and timely international delivery.',
      features: ['Sea freight', 'Air cargo', 'Door-to-door service']
    },
    {
      icon: Shield,
      title: 'Quality Assurance',
      description: 'Rigorous quality control processes ensuring products meet international standards.',
      features: ['Pre-shipment inspection', 'Quality certificates', 'Compliance testing']
    },
    {
      icon: BarChart3,
      title: 'Market Analysis',
      description: 'In-depth market research and analysis for strategic export planning.',
      features: ['Market trends', 'Competition analysis', 'Price benchmarking']
    },
    {
      icon: Headphones,
      title: 'Customer Support',
      description: '24/7 dedicated support throughout the entire export process.',
      features: ['Real-time tracking', 'Issue resolution', 'Communication support']
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Export Services</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive export solutions designed to streamline your international trade operations 
            and maximize your global market potential.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
            >
              <div className="bg-blue-100 p-4 rounded-lg w-16 h-16 flex items-center justify-center mb-6">
                <service.icon className="h-8 w-8 text-blue-700" />
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-gray-600 mb-4 leading-relaxed">{service.description}</p>
              
              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 bg-emerald-600 rounded-full"></div>
                    <span className="text-sm text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-blue-700 hover:bg-blue-800 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105">
            Request Custom Quote
          </button>
        </div>
      </div>
    </section>
  );
}