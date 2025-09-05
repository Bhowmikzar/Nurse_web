import React from "react";
import { useNavigate } from "react-router-dom";
import {
  Heart,
  Baby,
  Dog,
  Activity,
  ClipboardList,
  UserCheck,
  Shield,
  CreditCard,
  Star,
} from "lucide-react";

const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-screen bg-gray-900">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              'url("https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&q=80&w=2000")',
            opacity: "0.3",
          }}
        ></div>
        <div className="relative container mx-auto px-4 sm:px-6 py-32 sm:py-40">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
              Find Trusted Caregivers Anytime, Anywhere!
            </h1>
            <p className="text-xl text-white/90 mb-8">
              On-demand caregiving services for your loved ones.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => navigate("/service_provider")}
                className="w-full sm:w-auto bg-[#4A90E2] text-white px-8 py-3 rounded-full text-lg font-semibold hover:bg-[#357ABD] transition-colors shadow-lg hover:shadow-xl"
              >
                Join as caring partner
              </button>
              <button
                onClick={() => navigate("/service_Receiver")}
                className="w-full sm:w-auto bg-white text-[#4A90E2] px-8 py-3 rounded-full text-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg hover:shadow-xl"
              >
                Choose your caring partner
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-8 sm:mb-12 lg:mb-16 text-gray-800">
            Our Services
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {[
              {
                icon: Activity,
                title: "Fitness Care",
                desc: "Specialized care for your fitness",
              },
              {
                icon: Heart,
                title: "Elderly Care",
                desc: "Compassionate care for seniors in the comfort of their homes",
              },
              {
                icon: Baby,
                title: "Child Care",
                desc: "Professional and loving care for your little ones",
              },
              {
                icon: Dog,
                title: "Pet Care",
                desc: "Dedicated care for your furry family members",
              },
            ].map((service, index) => (
              <div
                key={index}
                className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow"
              >
                <service.icon className="w-10 sm:w-12 h-10 sm:h-12 text-[#4A90E2] mb-4" />
                <h3 className="text-lg sm:text-xl font-semibold mb-3 text-gray-800">
                  {service.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-600">
                  {service.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-8 sm:mb-12 lg:mb-16 text-gray-800">
            How It Works
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: ClipboardList,
                title: "Post a Request",
                desc: "Tell us about your care needs",
              },
              {
                icon: UserCheck,
                title: "Match with a Caregiver",
                desc: "We will connect you with qualified professionals",
              },
              {
                icon: Shield,
                title: "Get Quality Care",
                desc: "Receive professional care services",
              },
              {
                icon: CreditCard,
                title: "Secure Payments",
                desc: "Pay safely through our platform",
              },
            ].map((step, index) => (
              <div key={index} className="text-center">
                <div className="bg-[#4A90E2]/10 w-14 sm:w-16 h-14 sm:h-16 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
                  <step.icon className="w-7 sm:w-8 h-7 sm:h-8 text-[#4A90E2]" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3 text-gray-800">
                  {step.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-600">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-8 sm:mb-12 lg:mb-16 text-gray-800">
            What Our Clients Say
          </h2>
          <div className="max-w-4xl mx-auto">
            <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm">
              <div className="flex items-center mb-4 sm:mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 sm:w-5 h-4 sm:h-5 text-yellow-400 fill-current"
                  />
                ))}
              </div>
              <p className="text-base sm:text-lg text-gray-600 mb-6">
                " Caring Oracle has been a lifesaver for our family. The
                caregivers are professional, compassionate, and reliable. I
                highly recommend their services to anyone in need of quality
                care."
              </p>
              <div className="flex items-center">
                <img
                  src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100&h=100"
                  alt="Sarah Johnson"
                  className="w-10 sm:w-12 h-10 sm:h-12 rounded-full object-cover"
                />
                <div className="ml-3 sm:ml-4">
                  <h4 className="font-semibold text-gray-800 text-sm sm:text-base">
                    Sarah Johnson
                  </h4>
                  <p className="text-gray-600 text-xs sm:text-sm">
                    Elderly Care Client
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
