import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-950 text-white">
      <div className="text-center">
        <h1 className="text-5xl font-bold">🏓 Court Pilot</h1>

        <p className="mt-4 text-slate-300">
          Pickleball Court Management System
        </p>

        <p className="mt-8 text-sm text-slate-500">
          Version 0.1.0
        </p>
      </div>
    </main>
  );
}
