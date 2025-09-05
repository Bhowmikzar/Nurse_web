import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const Terms: React.FC = () => {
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
        <div className="max-w-3xl mx-auto bg-white p-8">
          <h1 className="text-3xl font-bold mb-8">Terms and Conditions</h1>

          <div className="prose max-w-none">
            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">
                1. Agreement to Terms
              </h2>
              <p className="text-gray-600 mb-4">
                By accessing or using CaringOracle's platform, you agree to be
                bound by these Terms and Conditions. If you disagree with any
                part of these terms, you may not access our services.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">
                2. User Responsibilities
              </h2>
              <p className="text-gray-600 mb-4">
                As a user of our platform, you agree to:
              </p>
              <ul className="list-disc pl-6 text-gray-600 mb-4">
                <li>Provide accurate and complete information</li>
                <li>Maintain the security of your account</li>
                <li>Comply with all applicable laws and regulations</li>
                <li>Respect the rights of other users</li>
                <li>Use the platform responsibly</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">
                3. Service Provider Terms
              </h2>
              <p className="text-gray-600 mb-4">Service providers must:</p>
              <ul className="list-disc pl-6 text-gray-600 mb-4">
                <li>Maintain required licenses and certifications</li>
                <li>Provide services professionally and safely</li>
                <li>Carry appropriate insurance coverage</li>
                <li>Complete background checks as required</li>
                <li>Maintain accurate availability information</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">4. Payment Terms</h2>
              <p className="text-gray-600 mb-4">
                Users agree to pay all fees associated with our services.
                Payment terms include:
              </p>
              <ul className="list-disc pl-6 text-gray-600 mb-4">
                <li>Service fees are non-refundable</li>
                <li>Platform fees may apply</li>
                <li>Payment processing through secure channels</li>
                <li>Cancellation policies as specified</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">
                5. Liability Limitations
              </h2>
              <p className="text-gray-600 mb-4">
                CaringOracle is not liable for:
              </p>
              <ul className="list-disc pl-6 text-gray-600 mb-4">
                <li>Actions of users or service providers</li>
                <li>Quality of care provided</li>
                <li>Indirect or consequential damages</li>
                <li>Service interruptions</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">
                6. Dispute Resolution
              </h2>
              <p className="text-gray-600 mb-4">
                Any disputes will be resolved through:
              </p>
              <ul className="list-disc pl-6 text-gray-600 mb-4">
                <li>Direct negotiation</li>
                <li>Mediation if necessary</li>
                <li>Binding arbitration as a last resort</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">
                7. Contact Information
              </h2>
              <p className="text-gray-600">
                For questions about these Terms, contact us at:
                <br />
                Email: legal@caringoracle.com
                <br />
                Phone: +1 (555) 123-4567
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Terms;
