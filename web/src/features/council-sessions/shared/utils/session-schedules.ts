export type SessionScheduleItem = {
  date: string;
  time: string;
  title: string;
  detail?: string;
};

export type SessionSchedule = {
  /** 公式の「会期及び日程表」のPDF */
  sourceUrl: string;
  items: SessionScheduleItem[];
};

/**
 * 定例会の日程（公式の「会期及び日程表」より、会議がある日だけ）。
 * キーは会期のslug。
 */
const SESSION_SCHEDULES: Record<string, SessionSchedule> = {
  "r8-4": {
    sourceUrl:
      "https://www.city.yashio.lg.jp/gikai/jokyo/nittei.files/R8-4kai-nittei.pdf",
    items: [
      {
        date: "12月1日（火）",
        time: "午前10時",
        title: "本会議",
        detail: "開会、議案の提案理由の説明",
      },
      {
        date: "12月9日（水）",
        time: "午前10時",
        title: "本会議",
        detail: "総括質疑、委員会付託",
      },
      { date: "12月10日（木）", time: "午前9時", title: "総務文教常任委員会" },
      { date: "12月11日（金）", time: "午前9時", title: "建設水道常任委員会" },
      { date: "12月14日（月）", time: "午前9時", title: "健康福祉常任委員会" },
      {
        date: "12月15日（火）",
        time: "午前10時",
        title: "本会議",
        detail: "一般質問",
      },
      {
        date: "12月16日（水）",
        time: "午前10時",
        title: "本会議",
        detail: "一般質問",
      },
      {
        date: "12月17日（木）",
        time: "午前10時",
        title: "本会議",
        detail: "一般質問",
      },
      {
        date: "12月18日（金）",
        time: "午前10時",
        title: "本会議",
        detail: "委員会報告、質疑、討論、採決",
      },
    ],
  },
};

/** 日程を登録していない会期は null */
export function getSessionSchedule(
  sessionSlug: string | null | undefined
): SessionSchedule | null {
  return sessionSlug ? (SESSION_SCHEDULES[sessionSlug] ?? null) : null;
}
