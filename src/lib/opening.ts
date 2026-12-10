
export function isOpenAt(
  vendor: { opensAt: string; closesAt: string },
  time: string
): boolean {
  return vendor.opensAt <= time && time < vendor.closesAt;
}