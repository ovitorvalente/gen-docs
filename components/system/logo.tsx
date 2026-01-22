import { FileText } from "lucide-react";
import Link from "next/link";

export function Logo() {
  return (
     <Link href="/" className="flex w-fit items-center gap-2 mb-4 bg-accent/10 p-4 border border-dashed border-secondary">
              <FileText className="size-6 text-primary" />
              <span className="text-xl font-bold bg-linear-to-r from-primary to-primary/60 bg-clip-text text-transparent">Gen Docs</span>
            </Link>
  );
}