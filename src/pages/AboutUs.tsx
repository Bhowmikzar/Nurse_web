import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Building2, Users2, Target, Award } from "lucide-react";

const AboutUs: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 py-16 relative">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="absolute top-6 left-6 flex items-center text-blue-600 hover:text-blue-800"
      >
        <ArrowLeft className="mr-2" />
        <span className="font-medium">Back</span>
      </button>

      <div className="container mx-auto px-4 sm:px-6">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            About CaringOracle
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We're on a mission to revolutionize the way people access and
            provide care services, making quality care accessible to everyone.
          </p>
        </div>

        {/* Mission & Values */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {[
            {
              icon: Building2,
              title: "Our Mission",
              description:
                "To connect those in need with qualified, compassionate caregivers, ensuring everyone has access to quality care.",
            },
            {
              icon: Users2,
              title: "Our Community",
              description:
                "A network of verified professionals and satisfied clients, building trust through exceptional service.",
            },
            {
              icon: Target,
              title: "Our Vision",
              description:
                "To become the world's most trusted platform for connecting care providers with those who need them.",
            },
            {
              icon: Award,
              title: "Our Values",
              description:
                "Integrity, compassion, and excellence in everything we do to serve our community.",
            },
          ].map((item, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-sm">
              <div className="text-blue-600 mb-4">
                <item.icon size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
              <p className="text-gray-600">{item.description}</p>
            </div>
          ))}
        </div>

        {/* Story Section */}
        <div className="bg-white rounded-lg shadow-sm p-8 mb-16">
          <h2 className="text-3xl font-bold mb-6">Our Story</h2>
          <div className="prose max-w-none text-gray-600">
            <p className="mb-4">
              Founded in 2025, CaringOracle emerged from a simple yet powerful
              idea: everyone deserves access to quality care. Our founders,
              having experienced the challenges of finding reliable caregivers
              for their own families, decided to create a solution that would
              make the process easier, safer, and more efficient.
            </p>
            <p className="mb-4">
              What started as a small platform connecting local caregivers with
              families has grown into a comprehensive care services marketplace,
              serving thousands of clients across the country. Our success is
              built on our commitment to vetting every caregiver thoroughly and
              maintaining high standards of service.
            </p>
            <p>
              Today, we continue to innovate and expand our services, always
              keeping our core mission in focus: connecting care providers with
              those who need them most, while ensuring safety, quality, and
              satisfaction for all parties involved.
            </p>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { number: "5000+", label: "Verified Caregivers" },
            { number: "10000+", label: "Satisfied Clients" },
            { number: "50+", label: "Cities Covered" },
            { number: "98%", label: "Client Satisfaction" },
          ].map((stat, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-lg shadow-sm text-center"
            >
              <div className="text-3xl font-bold text-blue-600 mb-2">
                {stat.number}
              </div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
