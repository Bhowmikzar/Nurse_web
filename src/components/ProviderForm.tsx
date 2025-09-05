import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { submitFormData, BaseFormData } from "../utils/googleSheetService";

interface CareProviderFormData extends BaseFormData {
  formType: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  qualification: string;
  experience: string;
  specialization: string;
  availability: string;
  references: string;
}

const ProviderForm: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<CareProviderFormData>({
    formType: "offer-care",
    name: "",
    email: "",
    phone: "",
    address: "",
    qualification: "",
    experience: "",
    specialization: "",
    availability: "",
    references: "",
  });
  const [agreed, setAgreed] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreed) {
      alert("Please agree to the terms and conditions before submitting.");
      return;
    }
    try {
      await submitFormData(formData, "care-providers");
      alert("Form submitted successfully!");
      navigate("/");
    } catch (error) {
      alert("Error submitting form. Please try again.");
      console.error("Form submission error:", error);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-center mb-8 text-blue-600">
        Share Your Details With Us
      </h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Name
            </label>
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Mobile Number (With WhatsApp Access)
            </label>
            <input
              type="tel"
              name="phone"
              required
              value={formData.phone}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Current Contact Address
            </label>
            <input
              type="text"
              name="address"
              required
              value={formData.address}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Qualifications
            </label>
            <input
              type="text"
              name="qualification"
              required
              value={formData.qualification}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Years of Experience
            </label>
            <input
              type="number"
              name="experience"
              required
              value={formData.experience}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Specialization
            </label>
            <select
              name="specialization"
              required
              value={formData.specialization}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 text-gray-500"
            >
              <option value="" disabled hidden className="text-gray-400">
                Select your specialization
              </option>
              <option value="elderly-care" className="text-gray-900">
                Elderly Care
              </option>
              <option value="child-care" className="text-gray-900">
                Child Care
              </option>
              <option value="fitness-care" className="text-gray-900">
                Fitness Care
              </option>
              <option value="pet-care" className="text-gray-900">
                Pet Care
              </option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Availability
            </label>
            <input
              type="text"
              name="availability"
              required
              value={formData.availability}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              placeholder="e.g., Weekdays 9AM-5PM"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Tell Us About Yourself
            </label>
            <textarea
              name="references"
              required
              value={formData.references}
              onChange={handleChange}
              rows={4}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              placeholder="Minimum 2000 Words"
            />
          </div>
        </div>

        <div className="pt-4 border-t border-gray-200">
          <div className="flex items-start">
            <div className="flex items-center h-5">
              <input
                id="agree-terms"
                name="agree-terms"
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="focus:ring-blue-500 h-4 w-4 text-blue-600 border-gray-300 rounded"
                required
              />
            </div>
            <div className="ml-3 text-sm">
              <label
                htmlFor="agree-terms"
                className="font-medium text-gray-700"
              >
                I agree to the{" "}
                <button
                  type="button"
                  onClick={() => navigate("/privacy")}
                  className="text-blue-600 hover:text-blue-500 underline"
                >
                  Terms of Service
                </button>
              </label>
            </div>
          </div>
        </div>

        <div className="flex justify-end space-x-4">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
          >
            Back
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={!agreed}
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProviderForm;
