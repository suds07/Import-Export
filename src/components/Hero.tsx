import React from 'react';
import { ArrowRight, TrendingUp, Shield, Clock } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="pt-16 bg-gradient-to-br from-blue-50 via-white to-emerald-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Premium Export
                <span className="text-blue-700 block">Solutions</span>
                <span className="text-emerald-600">Worldwide</span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Connecting global markets through reliable export services. We specialize in facilitating 
                international trade with precision, quality assurance, and unmatched expertise.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-blue-700 hover:bg-blue-800 text-white px-8 py-4 rounded-lg font-semibold flex items-center justify-center space-x-2 transition-all duration-300 transform hover:scale-105">
                <span>Get Export Quote</span>
                <ArrowRight className="h-5 w-5" />
              </button>
              <button className="border-2 border-blue-700 text-blue-700 hover:bg-blue-700 hover:text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300">
                View Our Services
              </button>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="text-center">
                <div className="bg-blue-100 p-3 rounded-full w-16 h-16 mx-auto mb-3 flex items-center justify-center">
                  <TrendingUp className="h-8 w-8 text-blue-700" />
                </div>
                <h3 className="font-semibold text-gray-900">Growth Focused</h3>
                <p className="text-sm text-gray-600">Expanding your reach</p>
              </div>
              <div className="text-center">
                <div className="bg-emerald-100 p-3 rounded-full w-16 h-16 mx-auto mb-3 flex items-center justify-center">
                  <Shield className="h-8 w-8 text-emerald-700" />
                </div>
                <h3 className="font-semibold text-gray-900">Quality Assured</h3>
                <p className="text-sm text-gray-600">Certified processes</p>
              </div>
              <div className="text-center">
                <div className="bg-orange-100 p-3 rounded-full w-16 h-16 mx-auto mb-3 flex items-center justify-center">
                  <Clock className="h-8 w-8 text-orange-700" />
                </div>
                <h3 className="font-semibold text-gray-900">Timely Delivery</h3>
                <p className="text-sm text-gray-600">On-schedule exports</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative z-10">
              <img
                src="https://images.pexels.com/photos/262353/pexels-photo-262353.jpeg"
                alt="Global shipping and export operations"
                className="rounded-2xl shadow-2xl w-full h-auto"
              />
              <div className="absolute -top-6 -right-6 bg-white p-6 rounded-xl shadow-lg border">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-700">50+</div>
                  <div className="text-sm text-gray-600">Countries Served</div>
                </div>
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg border">
                <div className="text-center">
                  <div className="text-3xl font-bold text-emerald-700">10+</div>
                  <div className="text-sm text-gray-600">Years Experience</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}