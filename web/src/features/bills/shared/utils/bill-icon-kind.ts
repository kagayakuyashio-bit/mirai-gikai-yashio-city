/** 議案カードなどに小さく添える絵の種類（議案の名前と番号から決める） */
export type BillIconKind =
  | "budget"
  | "insurance"
  | "landplan"
  | "water"
  | "sewer"
  | "tax"
  | "stamp"
  | "construction"
  | "purchase"
  | "personnel"
  | "opinion"
  | "petition"
  | "childcare"
  | "school"
  | "salary"
  | "travel"
  | "committee"
  | "workhours"
  | "road"
  | "designate"
  | "association"
  | "law";

/**
 * 議案の名前（件名）と議案番号から、絵の種類を決める。
 * 上にある条件ほど優先する。どれにも当てはまらない条例は "law"、それ以外は "law" と同じ扱い。
 */
export function getBillIconKind(bill: {
  name: string;
  bill_number?: string | null;
}): BillIconKind {
  const name = bill.name;
  const number = bill.bill_number ?? "";
  const has = (re: RegExp) => re.test(name);

  if (has(/工事請負契約/)) return "construction";
  if (has(/物品購入契約/)) return "purchase";
  if (has(/指定管理者/)) return "designate";
  if (has(/市道/)) return "road";
  if (has(/任命|選任|推薦/)) return "personnel";
  if (number.startsWith("請願") || has(/請願/)) return "petition";

  if (has(/補正予算|決算/)) {
    if (has(/国民健康保険|介護保険|後期高齢者医療/)) return "insurance";
    if (has(/区画整理/)) return "landplan";
    if (has(/上水道/)) return "water";
    if (has(/下水道/)) return "sewer";
    return "budget";
  }

  if (has(/水洗便所/)) return "sewer";
  if (has(/税条例|都市計画税|国民健康保険税/)) return "tax";
  if (has(/印鑑/)) return "stamp";
  if (has(/旅費/)) return "travel";
  if (has(/給与|報酬|期末手当/)) return "salary";
  if (has(/勤務時間/)) return "workhours";
  if (has(/保育|学童|乳児|児童/)) return "childcare";
  if (has(/修学資金|教育|学校/)) return "school";
  if (has(/附属機関|委員会条例/)) return "committee";
  if (has(/組合/)) return "association";

  // 議員提出の意見書・決議など（議第○号議案）
  if (number.startsWith("議第") || has(/意見書|決議/)) return "opinion";

  return "law";
}
