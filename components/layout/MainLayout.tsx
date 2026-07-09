import { ReactNode } from "react";
import Header from "./Header";

type MainLayoutProps = {
  children: ReactNode;
};

export default function MainLayout({
  children,
}: MainLayoutProps) {
  return (
    <div className="min-h-screen bg-slate-100">
      <Header />

      <main className="p-6">
        {children}
      </main>
    </div>
  );
}