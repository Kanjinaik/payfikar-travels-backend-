import api from "./api";
import { redirectToPath } from "../utils/runtime";

const RAZORPAY_SCRIPT_URL = "https://checkout.razorpay.com/v1/checkout.js";

const loadRazorpayScript = () =>
  new Promise((resolve, reject) => {
    if (typeof window === "undefined") {
      reject(new Error("Razorpay checkout is only available in the browser"));
      return;
    }

    if (window.Razorpay) {
      resolve(window.Razorpay);
      return;
    }

    const existingScript = document.querySelector(`script[src="${RAZORPAY_SCRIPT_URL}"]`);
    if (existingScript) {
      existingScript.addEventListener("load", () => resolve(window.Razorpay), { once: true });
      existingScript.addEventListener("error", () => reject(new Error("Failed to load Razorpay checkout")), {
        once: true,
      });
      return;
    }

    const script = document.createElement("script");
    script.src = RAZORPAY_SCRIPT_URL;
    script.async = true;
    script.onload = () => resolve(window.Razorpay);
    script.onerror = () => reject(new Error("Failed to load Razorpay checkout"));
    document.body.appendChild(script);
  });

export const createPaymentOrder = async (bookingData) => {
  const amount = Number(bookingData.amount ?? bookingData.total);

  if (!amount || amount <= 0) {
    throw new Error("Invalid booking amount");
  }

  const { data } = await api.post("/create-payment-order", { amount });

  if (!data?.success || !data?.order?.id || !data?.key) {
    throw new Error(data?.error || "Order creation failed");
  }

  return data;
};

export const verifyPayment = async (response, bookingData) => {
  const { data } = await api.post("/verify-payment", {
    order_id: response.razorpay_order_id,
    payment_id: response.razorpay_payment_id,
    signature: response.razorpay_signature,
    booking: bookingData,
  });

  if (!data?.success) {
    throw new Error(data?.error || data?.message || "Payment verification failed");
  }

  return data;
};

export const openRazorpay = async (paymentData, bookingData, navigate) => {
  await loadRazorpayScript();

  if (!window.Razorpay) {
    throw new Error("Razorpay checkout script is not available");
  }

  const options = {
    key: paymentData.key,
    amount: paymentData.order.amount,
    currency: paymentData.order.currency || "INR",
    name: "Payfikar Travels",
    description: "Payfikar booking payment",
    order_id: paymentData.order.id,
    handler: async (response) => {
      try {
        await verifyPayment(response, bookingData);
        alert("Booking confirmed!");

        if (navigate) {
          redirectToPath("/my-bookings", navigate);
          return;
        }

        redirectToPath("/my-bookings");
      } catch (error) {
        console.error("Payment verification failed:", error);
        alert(error?.response?.data?.error || error.message || "Payment verification failed");
      }
    },
    prefill: {
      name: bookingData.name || "Passenger",
      email: bookingData.email || "",
      contact: bookingData.phone || "",
    },
    theme: { color: "#ff8c00" },
  };

  const razorpay = new window.Razorpay(options);
  razorpay.on("payment.failed", (response) => {
    console.error("Razorpay payment failed:", response.error);
    alert(response.error?.description || "Payment failed");
  });
  razorpay.open();
};

export const processPayment = async (bookingData, navigate) => {
  const paymentData = await createPaymentOrder(bookingData);
  await openRazorpay(paymentData, bookingData, navigate);
};
