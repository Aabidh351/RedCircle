import EditDonationRequestForm from "./EditDonationRequestForm";


export const instant = false;

export default async function EditDonationRequestPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return <EditDonationRequestForm requestId={id} />;
}
