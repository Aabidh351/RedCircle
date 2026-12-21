  "use client";

  import { useEffect } from "react";
  import { useRouter } from "next/navigation";
  import { authClient } from "@/lib/auth-client";

  export default function DashboardGuard({
    children,
  }: {
    children: React.ReactNode;
  }) {
    const router = useRouter();
    const { data: session, isPending } = authClient.useSession();

    useEffect(() => {
      if (!isPending && !session) {
        router.replace("/login");
      }
    }, [isPending, session, router]);

    if (isPending || !session) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[#F7F3EF]">
          <div className="h-9 w-9 animate-spin rounded-full border-4 border-[#8E2337]/20 border-t-[#8E2337]" />
        </div>
      );
    }

    return <>{children}</>;
  }
