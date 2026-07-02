import { Users, HeartHandshake, Flag, ShieldCheck, GraduationCap, BookOpen, BookMarked } from "lucide-react";

export const banomIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  "muslimat-nu": Users,
  "fatayat-nu": HeartHandshake,
  "gp-ansor": Flag,
  banser: ShieldCheck,
  ipnu: GraduationCap,
  ippnu: BookOpen,
  jqh: BookMarked,
};
