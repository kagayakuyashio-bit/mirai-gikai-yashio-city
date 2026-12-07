import {
  Baby,
  Briefcase,
  Building2,
  Clock,
  Coins,
  Droplets,
  FileSignature,
  FileText,
  GraduationCap,
  Handshake,
  HardHat,
  HeartPulse,
  type LucideIcon,
  Map as MapIcon,
  MessageSquareText,
  Package,
  Percent,
  Route,
  Scale,
  Stamp,
  UserCheck,
  Users,
  Wallet,
  Waves,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  type BillIconKind,
  getBillIconKind,
} from "../../../shared/utils/bill-icon-kind";

const ICONS: Record<BillIconKind, LucideIcon> = {
  budget: Coins,
  insurance: HeartPulse,
  landplan: MapIcon,
  water: Droplets,
  sewer: Waves,
  tax: Percent,
  stamp: Stamp,
  construction: HardHat,
  purchase: Package,
  personnel: UserCheck,
  opinion: MessageSquareText,
  petition: FileSignature,
  childcare: Baby,
  school: GraduationCap,
  salary: Wallet,
  travel: Briefcase,
  committee: Users,
  workhours: Clock,
  road: Route,
  designate: Handshake,
  association: Building2,
  law: Scale,
};

type BillIconProps = {
  bill: { name: string; bill_number?: string | null };
  /** 外側の大きさ（既定は 40px）。例: "size-12" */
  className?: string;
};

/** 議案の種類に合わせた、小さな絵（飾りなので、読み上げは不要） */
export function BillIcon({ bill, className }: BillIconProps) {
  const Icon = ICONS[getBillIconKind(bill)] ?? FileText;
  return (
    <span
      aria-hidden="true"
      className={cn(
        "bg-mirai-gradient inline-flex size-10 shrink-0 items-center justify-center rounded-xl text-[#5b4a9e]",
        className
      )}
    >
      <Icon className="size-3/5" strokeWidth={1.75} />
    </span>
  );
}
