import Plans from "@/components/Plans";
import { Suspense } from "react";

function page() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center h-screen"></div>
      }
    >
      <Plans />
    </Suspense>
  );
}

export default page;
