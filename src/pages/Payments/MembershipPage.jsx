// MembershipPage.jsx
import React from "react";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import CheckoutForm from "./CheckoutForm";


const stripePromise = loadStripe("pk_test_51RfBWSRYFSf2ZrJGzYcqTessxcVVByGmsGM8v1wFdMslRhWbCgLfGMFRKFBpJeCP0pjb4Y5Kd5MXcd80gfcA2hC9003LVrhhoY");

const MembershipPage = () => {
  return (
    <div className="max-w-2xl mx-auto mt-10 p-6 bg-white rounded-lg shadow-lg text-center">
      <h2 className="text-3xl font-bold mb-4 text-yellow-600">Become a Gold Member</h2>
      <p className="mb-6 text-gray-700">
        Pay <strong>N Taka</strong> to unlock unlimited posting access and receive a <span className="text-yellow-500 font-semibold">Gold Badge</span>!
      </p>

      <Elements stripe={stripePromise}>
        <CheckoutForm />
      </Elements>
    </div>
  );
};

export default MembershipPage;
