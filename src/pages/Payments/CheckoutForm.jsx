import React, { useState } from "react";
import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";
import useAxiosSecure from "../../hook/useAxiosSecure";
import useAuth from "../../hook/useAuth";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useQueryClient } from '@tanstack/react-query';

const CheckoutForm = () => {
  const stripe = useStripe();
  const elements = useElements();
  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();
  const navigate = useNavigate();
  const { handleSubmit } = useForm();
  const queryClient = useQueryClient();

  const [processing, setProcessing] = useState(false);

  const onSubmit = async () => {
    if (!stripe || !elements) {
      Swal.fire("Stripe is not ready", "Please try again later.", "warning");
      return;
    }

    setProcessing(true);

    const card = elements.getElement(CardElement);
    if (!card) {
      Swal.fire("Card Error", "Card details not found.", "error");
      setProcessing(false);
      return;
    }

    // Create payment method
    const { paymentMethod, error: paymentMethodError } = await stripe.createPaymentMethod({
      type: "card",
      card,
    });

    if (paymentMethodError) {
      Swal.fire("Payment Method Error", paymentMethodError.message, "error");
      setProcessing(false);
      return;
    }

    try {
      // 1. Create payment intent on backend
      const res = await axiosSecure.post("/create-payment-intent", {
        amount: 500, // $5
        email: user.email,
      });

      const clientSecret = res.data.clientSecret;

      if (!clientSecret) {
        Swal.fire("Error", "Failed to get payment intent client secret.", "error");
        setProcessing(false);
        return;
      }

      // 2. Confirm card payment
      const confirmResult = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card,
          billing_details: {
            email: user.email,
          },
        },
      });

      if (confirmResult.error) {
        Swal.fire("Payment Failed", confirmResult.error.message, "error");
        setProcessing(false);
        return;
      }

      if (confirmResult.paymentIntent.status === "succeeded") {
        // 3. Update user membership status
       await axiosSecure.patch(`/users/membership?email=${user.email}`, {
      badge: "Gold Badge",
      membership: "Gold Membership",
    });
     queryClient.invalidateQueries(['userProfile', user.email]);

        Swal.fire({
          icon: "success",
          title: "Payment Successful",
          text: "You are now a Gold member!",
        }).then(() => {
          navigate("/dashboard/addpost");
        });
      } else {
        Swal.fire("Payment Not Completed", "Payment did not succeed.", "warning");
      }
    } catch (err) {
      console.error("Payment processing error:", err);
      Swal.fire("Error", "An unexpected error occurred.", "error");
    } finally {
      setProcessing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <CardElement className="border p-4 rounded mb-4 bg-white text-black" />
      <button
        type="submit"
        disabled={!stripe || processing}
        className="bg-yellow-500 text-white px-6 py-2 rounded hover:bg-yellow-600"
      >
        {processing ? "Processing..." : "Pay Now"}
      </button>
    </form>
  );
};

export default CheckoutForm;
