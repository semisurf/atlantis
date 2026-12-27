import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export function ProfileBar() {
  return (
    <div className="m-4 flex items-center gap-3 rounded-lg border p-3">
      <Avatar>
        <AvatarFallback>P</AvatarFallback>
      </Avatar>
      <span className="text-sm font-medium">Profile</span>
    </div>
  );
}
