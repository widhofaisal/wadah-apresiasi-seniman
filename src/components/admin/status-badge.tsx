import { Badge } from "@/components/ui/badge";

export function StatusBadge({ status }: { status: "DRAFT" | "PUBLISHED" }) {
  return (
    <Badge variant={status === "PUBLISHED" ? "default" : "secondary"}>
      {status === "PUBLISHED" ? "Terbit" : "Draft"}
    </Badge>
  );
}
