import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";

interface InfoDialogProps {
  user: {
    redux: { id: number; name: string; surname: string };
    zustand: { job: string; age: string };
    jotai: { status: boolean; role: string };
  };
}

function InfoRow({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="flex items-center justify-between py-2.5 border-b border-border last:border-0">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="text-sm font-medium text-foreground">{value}</span>
    </div>
  );
}

export function InfoDialog({ user }: InfoDialogProps) {
  const [open, setOpen] = useState(false);
  const { name, surname, id } = user.redux;
  const { job, age } = user.zustand;
  const { role, status } = user.jotai;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button className="text-sm font-medium text-muted-foreground hover:text-foreground cursor-pointer select-none bg-transparent border-0 outline-none transition-colors">
          Info
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold">
            User Profile
          </DialogTitle>
        </DialogHeader>

        <div className="flex items-center gap-3 py-3">
          <div>
            <p className="font-semibold text-foreground">
              {name} {surname}
            </p>
            <p className="text-xs text-muted-foreground">ID: {id}</p>
          </div>
          <span
            className="ml-auto inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium"
            style={{
              backgroundColor: status
                ? "oklch(0.92 0.12 140 / 15%)"
                : "oklch(0.92 0.02 0 / 10%)",
              color: status ? "oklch(0.62 0.15 140)" : "oklch(0.5 0.02 0)",
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{
                backgroundColor: status
                  ? "oklch(0.62 0.15 140)"
                  : "oklch(0.5 0.02 0)",
              }}
            />
            {status ? "Active" : "Inactive"}
          </span>
        </div>

        <div className="rounded-lg border border-border bg-muted/20 px-4">
          <InfoRow label="Company" value={job} />
          <InfoRow label="Age" value={age} />
          <InfoRow label="Role" value={role} />
        </div>

        <DialogFooter showCloseButton className="mt-2" />
      </DialogContent>
    </Dialog>
  );
}
