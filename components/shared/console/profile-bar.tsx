import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export function ProfileBar() {
  return (
    <div className="flex items-center gap-3 border-t px-6 py-4">
      <Avatar>
        <AvatarFallback>P</AvatarFallback>
      </Avatar>
      <span className="text-sm font-medium">Profile</span>
    </div>
  );
}
