import { Metadata } from "next";
import { DashboardContent } from "@/components/dashboard/DashboardContent";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "User analytics and metrics.",
};

export default async function DashboardPage() {
  return (
    <>
      <DashboardContent />
    </>
  );
}
