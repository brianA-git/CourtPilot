import MainLayout from "@/components/layout/MainLayout";

export default function Home() {
  return (
    <MainLayout>
      <div>
        <h2 className="text-3xl font-bold">
          Welcome to Court Pilot
        </h2>

        <p className="mt-2 text-slate-600">
          Pickleball Court Management System
        </p>
      </div>
    </MainLayout>
  );
}