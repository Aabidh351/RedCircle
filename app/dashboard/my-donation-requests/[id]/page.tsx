
import { Suspense } from "react";
import DonationRequestDetails from "./DonationRequestDetails";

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
        <div className="flex min-h-60 items-center justify-center">
          <div className="h-9 w-9 animate-spin rounded-full border-4 border-[#8E2337]/20 border-t-[#8E2337]" />
        </div>
      }
    >
      <DonationRequestDetails id={id} />
    </Suspense>
  );
}
