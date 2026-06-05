export function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function progressWidth(value: string) {
  const number = Number(value.replace(/[^0-9.]/g, ""));
  if (Number.isNaN(number)) return "60%";
  return `${Math.min(100, Math.max(5, number))}%`;
}
