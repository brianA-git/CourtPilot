import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Trophy } from "lucide-react";

export default function Header() {
  return (
    <header className="border-b bg-white">
      <div className="mx-auto flex h-16 items-center justify-between px-6">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Trophy className="h-6 w-6 text-emerald-600" />
          <h1 className="text-xl font-bold text-slate-900">
            Court Pilot
          </h1>
        </div>

        {/* User */}
        <div className="flex items-center gap-3">
          <span className="text-sm text-slate-600">
            Pherlito
          </span>

          <Avatar>
            <AvatarFallback>PH</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
}