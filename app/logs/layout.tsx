import { Suspense } from "react";
import Navbar from "../components/Navbar";

export default function LogsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen w-full flex-col">LOADING LOGS...</div>
      }
    >
      <div className="flex min-h-screen w-full flex-col">
        <Navbar></Navbar>
        {children}
      </div>
    </Suspense>
  );
}
