import React from 'react';
import { Phone, Mail, User, Award, Calendar, MapPin } from 'lucide-react';

interface TeamMember {
  id: string;
  name: string;
  role: string;
  phone: string;
  email: string;
  experience: string;
  specialization: string;
  image: string;
}

const teamMembers: TeamMember[] = [
  {
    id: '1',
    name: 'Harshil Modi',
    role: 'Founder & CEO',
    phone: '+91 9898408110',
    email: 'utsavmodi027@gmail.com',
    experience: '15+ Years',
    specialization: 'Project Management & Design',
    image: '/image copy.png'
  }
];

export const TeamContact: React.FC = () => {
  return (
    <section className="py-24 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Meet Our Founder</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Led by experienced construction professional Harshil Modi, H&K BUILDCON delivers exceptional 
            construction solutions with over 15 years of industry expertise.
          </p>
        </div>

        <div className="flex justify-center mb-16">
          <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group max-w-sm">
            <div className="relative">
              <img
                src={teamMembers[0].image}
                alt={teamMembers[0].name}
                className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
            
            <div className="p-8">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{teamMembers[0].name}</h3>
                <p className="text-orange-500 font-semibold text-lg">{teamMembers[0].role}</p>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-center text-gray-600">
                  <Award className="h-5 w-5 text-orange-500 mr-3" />
                  <span className="font-medium">{teamMembers[0].experience} Experience</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <User className="h-5 w-5 text-orange-500 mr-3" />
                  <span>{teamMembers[0].specialization}</span>
                </div>
              </div>

              <div className="space-y-3">
                <a
                  href={`tel:${teamMembers[0].phone}`}
                  className="flex items-center justify-center w-full bg-orange-500 text-white py-3 px-6 rounded-lg hover:bg-orange-600 transition-colors font-semibold"
                >
                  <Phone className="h-5 w-5 mr-2" />
                  Call {teamMembers[0].phone}
                </a>
                <a
                  href={`mailto:${teamMembers[0].email}`}
                  className="flex items-center justify-center w-full border-2 border-orange-500 text-orange-500 py-3 px-6 rounded-lg hover:bg-orange-50 transition-colors font-semibold"
                >
                  <Mail className="h-5 w-5 mr-2" />
                  Send Email
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Contact CTA Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 lg:p-12">
          <div className="text-center">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Ready to Start Your Project?</h3>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Harshil Modi and the H&K BUILDCON team are ready to discuss your construction needs. 
              We'll provide a detailed consultation and personalized quote within 24 hours.
            </p>
            
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Phone className="h-8 w-8 text-orange-500" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Instant Response</h4>
                <p className="text-sm text-gray-600">Call us for immediate assistance and quick quotes</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Calendar className="h-8 w-8 text-blue-500" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Free Consultation</h4>
                <p className="text-sm text-gray-600">Schedule a detailed discussion about your project</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="h-8 w-8 text-green-500" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Site Visit</h4>
                <p className="text-sm text-gray-600">On-site evaluation and personalized recommendations</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+919898408110"
                className="bg-orange-500 text-white px-8 py-4 rounded-lg font-semibold hover:bg-orange-600 transition-all transform hover:scale-105 flex items-center justify-center"
              >
                <Phone className="h-5 w-5 mr-2" />
                Call +91 9898408110
              </a>
              <a
                href="mailto:utsavmodi027@gmail.com"
                className="border-2 border-orange-500 text-orange-500 px-8 py-4 rounded-lg font-semibold hover:bg-orange-50 transition-all flex items-center justify-center"
              >
                <Mail className="h-5 w-5 mr-2" />
                Email Harshil Modi
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};