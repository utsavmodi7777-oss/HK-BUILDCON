import './App.css';
import { Logo } from './components/Logo';
import { TeamContact } from './components/TeamContact';
import { GoogleMapsComponent } from './components/GoogleMapsComponent';
import { Footer } from './components/Footer';
import { Building2, Palette, Lightbulb, CheckCircle } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header/Hero Section */}
      <header className="bg-gradient-to-r from-slate-900 to-slate-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center justify-center mb-8">
            <Logo size="xl" />
          </div>
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">H&K BUILDCON</h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-6">
              Professional Construction & AI Design Consultant
            </p>
            <p className="text-lg text-gray-400 max-w-3xl mx-auto">
              Transforming visions into reality with expert construction services and innovative AI-powered design solutions
            </p>
          </div>
        </div>
      </header>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
            <p className="text-xl text-gray-600">Comprehensive construction and design solutions</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <Building2 className="h-12 w-12 text-orange-500 mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Construction Services</h3>
              <p className="text-gray-600">
                Expert construction for residential, commercial, and hospitality projects with uncompromising quality and attention to detail.
              </p>
            </div>
            
            <div className="bg-gray-50 p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <Palette className="h-12 w-12 text-orange-500 mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Interior Design</h3>
              <p className="text-gray-600">
                Creative interior design solutions that blend aesthetics with functionality to create stunning living and working spaces.
              </p>
            </div>
            
            <div className="bg-gray-50 p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <Lightbulb className="h-12 w-12 text-orange-500 mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">AI Design Consultant</h3>
              <p className="text-gray-600">
                Cutting-edge AI-powered design consultation to optimize space planning, materials, and design decisions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-gradient-to-br from-orange-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose H&K BUILDCON</h2>
            <p className="text-xl text-gray-600">Excellence in every project</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <CheckCircle className="h-16 w-16 text-orange-500 mx-auto mb-4" />
              <h4 className="text-xl font-semibold text-gray-900 mb-2">15+ Years Experience</h4>
              <p className="text-gray-600">Proven track record in construction excellence</p>
            </div>
            <div className="text-center">
              <CheckCircle className="h-16 w-16 text-orange-500 mx-auto mb-4" />
              <h4 className="text-xl font-semibold text-gray-900 mb-2">Quality Materials</h4>
              <p className="text-gray-600">Only the finest materials for lasting results</p>
            </div>
            <div className="text-center">
              <CheckCircle className="h-16 w-16 text-orange-500 mx-auto mb-4" />
              <h4 className="text-xl font-semibold text-gray-900 mb-2">AI Innovation</h4>
              <p className="text-gray-600">Cutting-edge technology meets traditional craftsmanship</p>
            </div>
            <div className="text-center">
              <CheckCircle className="h-16 w-16 text-orange-500 mx-auto mb-4" />
              <h4 className="text-xl font-semibold text-gray-900 mb-2">Customer Satisfaction</h4>
              <p className="text-gray-600">Your vision, our commitment</p>
            </div>
          </div>
        </div>
      </section>

      {/* Locations Section */}
      <section id="locations" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Project Locations</h2>
            <p className="text-xl text-gray-600">Serving clients across India</p>
          </div>
          <GoogleMapsComponent />
        </div>
      </section>

      {/* Team/Contact Section */}
      <TeamContact />

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
