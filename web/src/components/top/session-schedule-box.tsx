import { CalendarDays, ChevronDown } from "lucide-react";
import { formatSessionLabel } from "@/features/council-sessions/shared/utils/format-session-label";
import { getSessionSchedule } from "@/features/council-sessions/shared/utils/session-schedules";

type Props = {
  session: { slug: string | null; name: string; start_date: string };
};

/** クリックすると、その定例会の日程が日付順に開く。日程がない会期では何も出さない */
export function SessionScheduleBox({ session }: Props) {
  const schedule = getSessionSchedule(session.slug);
  if (!schedule) return null;

  return (
    <details className="group bg-card border border-border rounded-lg">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 hover:bg-muted/40 rounded-lg [&::-webkit-details-marker]:hidden">
        <div className="flex items-start gap-3">
          <CalendarDays className="w-6 h-6 text-primary shrink-0 mt-0.5" />
          <div>
            <p className="font-bold text-mirai-text">
              {formatSessionLabel(session)}の日程
            </p>
            <p className="mt-0.5 text-sm text-mirai-text-secondary">
              本会議と委員会の日を一覧で見られます
            </p>
          </div>
        </div>
        <ChevronDown className="w-5 h-5 text-mirai-text-muted shrink-0 transition-transform group-open:rotate-180" />
      </summary>
      <div className="mx-5 border-t border-border">
        <ol className="flex flex-col divide-y divide-border">
          {schedule.items.map((item) => (
            <li key={item.date} className="py-3 text-mirai-text">
              <span className="block text-xs text-mirai-text-secondary">
                {item.date}　{item.time}から
              </span>
              <span className="block text-sm font-bold leading-snug">
                {item.title}
                {item.detail ? `（${item.detail}）` : ""}
              </span>
            </li>
          ))}
        </ol>
        <p className="border-t border-border py-3 text-xs leading-relaxed text-mirai-text-secondary">
          会議がある日だけを載せています。日程は変わることがあります。出典：
          <a
            href={schedule.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            八潮市議会 会期及び日程表（公式PDF）
          </a>
        </p>
      </div>
    </details>
  );
}
