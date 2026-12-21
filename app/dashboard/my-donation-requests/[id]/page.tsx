
import { Suspense } from "react";
import DonationRequestDetails from "./DonationRequestDetails";
import LoadingAnimation from "./LoadingAnimation";

export const instant = false;

export default async function DonationRequestDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <Suspense
      fallback={
        <LoadingAnimation />
      }
    >
      <DonationRequestDetails id={id} />
    </Suspense>
  );
}
