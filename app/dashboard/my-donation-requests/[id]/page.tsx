
import { Suspense } from "react";
import DonationRequestDetails from "./DonationRequestDetails";
import LoadingAnimation from "./LoadingAnimation";

export const instant = false;

export default function DonationRequestDetailsPage() {
  return (
    <Suspense
      fallback={
        <LoadingAnimation />
      }
    >
      <DonationRequestDetails />
    </Suspense>
  );
}
