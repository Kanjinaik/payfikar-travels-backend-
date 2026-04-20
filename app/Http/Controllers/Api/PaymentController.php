<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;
use Razorpay\Api\Api;

class PaymentController extends Controller
{
    private function razorpay(): Api
    {
        return new Api(
            (string) config('services.razorpay.key'),
            (string) config('services.razorpay.secret')
        );
    }

    /**
     * Create Razorpay order.
     */
    public function createOrder(Request $request)
    {
        $validated = $request->validate([
            'amount' => ['required', 'numeric', 'min:1'],
        ]);

        try {
            $order = $this->razorpay()->order->create([
                'receipt' => 'booking_' . time(),
                'amount' => (int) round($validated['amount'] * 100),
                'currency' => 'INR',
            ]);

            return response()->json([
                'success' => true,
                'message' => 'Razorpay order created successfully',
                'key' => config('services.razorpay.key'),
                'order' => $order,
            ]);
        } catch (\Exception $e) {
            Log::error('Razorpay order creation failed', [
                'message' => $e->getMessage(),
            ]);

            return response()->json([
                'success' => false,
                'error' => $e->getMessage(),
            ], 500);
        }
    }

    /**
     * Verify Razorpay payment and create booking.
     */
    public function verifyPayment(Request $request)
    {
        $validated = $request->validate([
            'order_id' => ['required', 'string'],
            'payment_id' => ['required', 'string'],
            'signature' => ['required', 'string'],
            'booking' => ['required', 'array'],
            'booking.ferry_id' => ['required', 'integer'],
            'booking.passengers' => ['required', 'integer', 'min:1'],
            'booking.adults' => ['nullable', 'integer', 'min:0'],
            'booking.children' => ['nullable', 'integer', 'min:0'],
            'booking.vehicle_type' => ['nullable', 'string'],
            'booking.vehicle_count' => ['nullable', 'integer', 'min:0'],
            'booking.special_requests' => ['nullable', 'string'],
            'booking.amount' => ['required', 'numeric', 'min:1'],
            'booking.travel_date' => ['required', 'date'],
        ]);

        try {
            $this->razorpay()->utility->verifyPaymentSignature([
                'razorpay_order_id' => $validated['order_id'],
                'razorpay_payment_id' => $validated['payment_id'],
                'razorpay_signature' => $validated['signature'],
            ]);

            $bookingData = $validated['booking'];

            $booking = Booking::create([
                'user_id' => Auth::id(),
                'ferry_id' => $bookingData['ferry_id'],
                'passengers' => $bookingData['passengers'],
                'adults' => $bookingData['adults'] ?? 1,
                'children' => $bookingData['children'] ?? 0,
                'vehicle_type' => $bookingData['vehicle_type'] ?? 'none',
                'vehicle_count' => $bookingData['vehicle_count'] ?? 0,
                'special_requests' => $bookingData['special_requests'] ?? null,
                'total_amount' => $bookingData['amount'],
                'booking_date' => now(),
                'travel_date' => $bookingData['travel_date'],
                'status' => Booking::STATUS_CONFIRMED,
                'razorpay_order_id' => $validated['order_id'],
                'razorpay_payment_id' => $validated['payment_id'],
                'razorpay_signature' => $validated['signature'],
            ]);

            return response()->json([
                'success' => true,
                'message' => 'Payment verified and booking created successfully',
                'booking_id' => $booking->id,
                'booking' => $booking,
            ]);
        } catch (\Exception $e) {
            Log::error('Razorpay payment verification failed', [
                'message' => $e->getMessage(),
                'order_id' => $validated['order_id'] ?? null,
                'payment_id' => $validated['payment_id'] ?? null,
                'user_id' => Auth::id(),
            ]);

            return response()->json([
                'success' => false,
                'message' => 'Payment verification failed',
                'error' => $e->getMessage(),
            ], 400);
        }
    }
}
