// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { submitFormData, BaseFormData } from "../utils/googleSheetService";

// interface NurseRequestFormData extends BaseFormData {
//   formType: string;
//   name: string;
//   email: string;
//   phone: string;
//   address: string;
//   careType: string;
//   patientAge: string;
//   careDetails: string;
//   preferredSchedule: string;
// }

// const RequestForm: React.FC = () => {
//   const navigate = useNavigate();
//   const [formData, setFormData] = useState<NurseRequestFormData>({
//     formType: "need-nurse",
//     name: "",
//     email: "",
//     phone: "",
//     address: "",
//     careType: "",
//     patientAge: "",
//     careDetails: "",
//     preferredSchedule: "",
//   });

//   const handleChange = (
//     e: React.ChangeEvent<
//       HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
//     >
//   ) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     try {
//       await submitFormData(formData, "nurse-requests");
//       alert("Form submitted successfully!");
//       navigate("/");
//     } catch (error) {
//       alert("Error submitting form. Please try again.");
//       console.error("Form submission error:", error);
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit} className="space-y-6">
//       <div className="space-y-4">
//         <div>
//           <label className="block text-sm font-medium text-gray-700">
//             Name
//           </label>
//           <input
//             type="text"
//             name="name"
//             required
//             value={formData.name}
//             onChange={handleChange}
//             className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
//           />
//         </div>

//         <div>
//           <label className="block text-sm font-medium text-gray-700">
//             Email
//           </label>
//           <input
//             type="email"
//             name="email"
//             required
//             value={formData.email}
//             onChange={handleChange}
//             className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
//           />
//         </div>

//         <div>
//           <label className="block text-sm font-medium text-gray-700">
//             Phone
//           </label>
//           <input
//             type="tel"
//             name="phone"
//             required
//             value={formData.phone}
//             onChange={handleChange}
//             className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
//           />
//         </div>

//         <div>
//           <label className="block text-sm font-medium text-gray-700">
//             Address
//           </label>
//           <input
//             type="text"
//             name="address"
//             required
//             value={formData.address}
//             onChange={handleChange}
//             className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
//           />
//         </div>

//         <div>
//           <label className="block text-sm font-medium text-gray-700">
//             Type of Care Needed
//           </label>
//           <select
//             name="careType"
//             required
//             value={formData.careType}
//             onChange={handleChange}
//             className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 text-gray-500"
//           >
//             <option value="" disabled hidden className="text-gray-400">
//               Select care type
//             </option>
//             <option value="elderly" className="text-gray-900">
//               Elderly Care
//             </option>
//             <option value="child" className="text-gray-900">
//               Child Care
//             </option>
//             <option value="fitness" className="text-gray-900">
//               Fitness Care
//             </option>
//             <option value="pet" className="text-gray-900">
//               Pet Care
//             </option>
//           </select>
//         </div>

//         <div>
//           <label className="block text-sm font-medium text-gray-700">
//             Patient Age
//           </label>
//           <input
//             type="number"
//             name="patientAge"
//             required
//             value={formData.patientAge}
//             onChange={handleChange}
//             className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
//           />
//         </div>

//         <div>
//           <label className="block text-sm font-medium text-gray-700">
//             Care Details
//           </label>
//           <textarea
//             name="careDetails"
//             required
//             value={formData.careDetails}
//             onChange={handleChange}
//             rows={4}
//             className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
//           />
//         </div>

//         <div>
//           <label className="block text-sm font-medium text-gray-700">
//             Preferred Schedule
//           </label>
//           <input
//             type="text"
//             name="preferredSchedule"
//             required
//             value={formData.preferredSchedule}
//             onChange={handleChange}
//             className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
//             placeholder="e.g., Weekdays 9AM-5PM"
//           />
//         </div>
//       </div>

//       <div className="flex justify-end space-x-4">
//         <button
//           type="button"
//           onClick={() => navigate("/")}
//           className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
//         >
//           Back
//         </button>
//         <button
//           type="submit"
//           className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
//         >
//           Submit
//         </button>
//       </div>
//     </form>
//   );
// };

// export default RequestForm;

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const RequestForm: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the email to your backend
    console.log("Email submitted:", email);
    setIsSubscribed(true);
    // You might want to add actual email submission logic here
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="text-center">
          <h1 className="text-3xl font-extrabold text-gray-900 mb-2">
            Request for Care
          </h1>
          <div className="mt-6">
            <h2 className="text-4xl font-bold text-gray-900">Coming Soon</h2>
            <p className=" text-2xl mt-8 text-blue-600 font-medium">
              We're working hard to bring you this service.
            </p>
          </div>
        </div>

        <div className="mt-8 bg-white py-8 px-4  sm:px-10">
          <p className="text-gray-600 mb-6 text-center">
            Get notified when we launch our care request service. Stay tuned for
            updates!
          </p>

          {isSubscribed ? (
            <div className="rounded-md bg-green-50 p-4">
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg
                    className="h-5 w-5 text-green-400"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-green-800">
                    Thank you for your interest! We'll notify you when we
                    launch.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="email" className="sr-only">
                  Email address
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                />
              </div>

              <div>
                <button
                  type="submit"
                  className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                  Notify Me
                </button>
              </div>
            </form>
          )}

          <div className="mt-6 text-center">
            <button
              onClick={() => navigate("/")}
              className="font-medium text-blue-600 hover:text-blue-500"
            >
              &larr; Back to home
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RequestForm;
