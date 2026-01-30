"use client";

import { useState } from "react";
import { plans } from "@/constants/pricing";
import Switch from "@/components/ui/Switch";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import Modal from "@/components/ui/Modal";
import PaymentSuccessModalContent from "@/components/PaymentSuccessModalContent";

export default function Plans() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const success = searchParams.get("success") === "true";

  const [activePlan, setActivePlan] = useState("monthly");

  const closeSuccessModal = () => {
    router.replace("/", { scroll: false });
  };

  return (
    <div className="min-h-screen py-10 lg:py-16 px-4">
      <div className="container mx-auto text-center">
        <h1 className="text-4xl font-bold"> Pick Your VPS Option</h1>
        <p className=" leading-5 text-gray-500 mt-6">
          As am hastily invited settled at limited civilly fortune me. <br />
          Really spring in extent. Judge but built party world. Of so am he
          remember although.
        </p>
        <div className="flex justify-center items-center mt-8">
          <Switch
            sideLabels={["Monthly", "Yearly"]}
            checked={activePlan === "yearly"}
            onCheckedChange={(checked) =>
              setActivePlan(checked ? "yearly" : "monthly")
            }
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-12 lg:px-40 ">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className=" border py-6 border-gray-300 rounded-xl p-4 flex flex-col justify-center gap-6"
            >
              <h2 className=" text-4xl font-semibold">{plan.name}</h2>
              <ul className="space-y-2">
                {plan.features.map((feature) => (
                  <li
                    className=" list-disc list-inside text-gray-600 text-sm"
                    key={feature}
                  >
                    {feature}
                  </li>
                ))}
              </ul>
              <p className="text-gray-600">
                <span className="text-4xl font-semibold">
                  $
                  {activePlan === "yearly"
                    ? plan.yearlyPrice
                    : plan.monthlyPrice}
                </span>
                <br />
                <span className="text-sm">
                  / {activePlan === "yearly" ? "year" : "month"}
                </span>
              </p>
              <Link
                href={
                  activePlan === "yearly" ? plan.yearlyUrl : plan.monthlyUrl
                }
                className="bg-black cursor-pointer text-white px-4 py-2 w-fit mx-auto rounded-md"
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>

      {success && (
        <Modal open={success} onClose={closeSuccessModal}>
          <PaymentSuccessModalContent onClose={closeSuccessModal} />
        </Modal>
      )}
    </div>
  );
}
