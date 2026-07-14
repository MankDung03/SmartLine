export const distributionTiming: Option[] = [
  {
    /*input 01 */
    label: "今すぐ配信",
    value: "delivery_now",
  },
  {
    /*input 02 */
    label: "日時指定",
    value: "date_and_time_specification",
  },
] as const;
export const executionTiming: Option[] = [
  {
    /*input 01 */
    label: "間隔指定",
    value: "0",
  },
  {
    /*input 02 */
    label: "時刻指定",
    value: "1",
  },
] as const;

export const target: Option[] = [
  {
    /*input 01 */
    label: "すべての友だち",
    value: "all_friends",
  },
  {
    /*input 02 */
    label: "絞り込み",
    value: "narrow_down",
  },
] as const;

export enum Plan {
  スタンダードプラン = 0,
  フリープラン = 1,
  ライトプラン = 2,
}

export const conditionMap: Record<string, { label: string; value: string }[]> =
  {
    string: [
      { label: "一致する", value: "==" },
      { label: "一致しない", value: "!=" },
    ],
    number: [
      { label: "一致する", value: "==" },
      { label: "一致しない", value: "!=" },
      { label: "より大きい", value: ">" },
      { label: "より小さい", value: "<" },
      { label: "以上", value: ">=" },
      { label: "以下", value: "<=" },
    ],
    datetime: [
      { label: "一致する", value: "==" },
      { label: "一致しない", value: "!=" },
      { label: "以降", value: ">=" },
      { label: "以前", value: "<=" },
    ],
    date: [
      { label: "一致する", value: "==" },
      { label: "一致しない", value: "!=" },
      { label: "以降", value: ">=" },
      { label: "以前", value: "<=" },
    ],
  };
