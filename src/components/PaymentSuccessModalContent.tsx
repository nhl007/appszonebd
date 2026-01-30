"use client";

export type PaymentSuccessModalContentProps = {
  onClose: () => void;
};

export function PaymentSuccessModalContent({ onClose }: PaymentSuccessModalContentProps) {
  return (
    <div className="text-center">
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-green-100">
        <svg
          className="h-8 w-8 text-green-600"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M5 13l4 4L19 7"
          />
        </svg>
      </div>
      <h2 className="text-xl font-semibold text-slate-900">
        Your payment is successful
      </h2>
      <p className="mt-2 text-slate-600">
        Thank you for your purchase. Your payment has been processed successfully.
      </p>
      <button
        type="button"
        onClick={onClose}
        className="mt-6 w-full rounded-xl bg-slate-900 px-4 py-3 font-medium text-white transition hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2"
      >
        Continue
      </button>
    </div>
  );
}

export default PaymentSuccessModalContent;
