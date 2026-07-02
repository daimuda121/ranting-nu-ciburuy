import { PageHero } from "@/components/layout/PageHero";
import { Card } from "@/components/ui/card";
import { FadeIn } from "@/components/ui/fade-in";
import { MapPin, Clock } from "lucide-react";
import { agendaList } from "@/data/agenda";
import { cn } from "@/lib/utils";

const MONTH_NAMES = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember",
];
const DAY_NAMES = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];

function CalendarMonth() {
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const eventDays = new Set(
    agendaList.filter((a) => a.monthIndex === month).map((a) => a.dateNum)
  );

  const cells: (number | null)[] = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  return (
    <Card className="p-5">
      <div className="mb-4 text-center text-lg font-bold text-gray-900">
        {MONTH_NAMES[month]} {year}
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-xs font-bold text-gray-500">
        {DAY_NAMES.map((d) => (
          <div key={d} className="py-2">
            {d}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {cells.map((day, i) => (
          <div
            key={i}
            className={cn(
              "relative flex h-11 items-center justify-center rounded-lg text-sm",
              day === today.getDate() ? "bg-nu-green font-bold text-white" : "text-gray-700"
            )}
          >
            {day ?? ""}
            {day && eventDays.has(day) && day !== today.getDate() && (
              <span className="absolute bottom-1.5 h-1.5 w-1.5 rounded-full bg-nu-gold" />
            )}
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center gap-4 text-xs text-gray-500">
        <span className="flex items-center gap-1">
          <span className="h-2.5 w-2.5 rounded-full bg-nu-green" /> Hari ini
        </span>
        <span className="flex items-center gap-1">
          <span className="h-2.5 w-2.5 rounded-full bg-nu-gold" /> Ada agenda
        </span>
      </div>
    </Card>
  );
}

export function Agenda() {
  return (
    <div>
      <PageHero
        title="Agenda"
        description="Halaman Agenda menampilkan jadwal kegiatan Ranting Nahdlatul Ulama Desa Ciburuy, mulai dari pengajian rutin, rapat pengurus, hingga kegiatan sosial dan keagamaan lainnya."
      />

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 lg:grid-cols-[380px_1fr]">
          <FadeIn>
            <CalendarMonth />
          </FadeIn>

          <FadeIn delay={100}>
            <h2 className="mb-5 text-lg font-bold text-gray-900">Agenda Mendatang</h2>
            <div className="space-y-4">
              {agendaList.map((a) => (
                <Card key={a.title} className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
                  <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-lg bg-nu-green text-white">
                    <span className="text-xl font-extrabold leading-none">{a.dateNum}</span>
                    <span className="text-[11px] font-medium leading-none">{a.month}</span>
                  </div>
                  <div className="flex-1">
                    <div className="text-xs font-semibold uppercase tracking-wide text-nu-gold">
                      {a.day}, {a.dateNum} {a.month} {a.year}
                    </div>
                    <h3 className="mt-1 text-base font-bold text-gray-900">{a.title}</h3>
                    <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-xs text-gray-600">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" /> {a.time}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" /> {a.location}
                      </span>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
