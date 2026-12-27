import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export function CreateSpaceDialog() {
  return (
    <Dialog>
      <DialogTrigger render={<Button />}>
        <Plus />
        Create space
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create space</DialogTitle>
          <DialogDescription>
            Spaces keep related threads and files together.
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}
