export type WalkthroughAction =
  | { type: "next" }
  | { type: "previous" }
  | { type: "first" }
  | { type: "last" }
  | { type: "go"; index: number };

export function stepReducer(
  current: number,
  action: WalkthroughAction,
  stepCount: number,
) {
  const last = Math.max(0, stepCount - 1);

  switch (action.type) {
    case "next":
      return Math.min(current + 1, last);
    case "previous":
      return Math.max(current - 1, 0);
    case "first":
      return 0;
    case "last":
      return last;
    case "go":
      return Math.min(Math.max(action.index, 0), last);
  }
}
