import AsyncStorage from "@react-native-async-storage/async-storage";

const KEY = "jrtv.ticketBalance";
const LEGACY_KEY = "jrtv.jewelBalance";

export async function getTicketBalance(): Promise<number> {
  try {
    const raw =
      (await AsyncStorage.getItem(KEY)) ??
      (await AsyncStorage.getItem(LEGACY_KEY));
    const n = raw ? Number(raw) : 0;
    return Number.isFinite(n) && n >= 0 ? Math.floor(n) : 0;
  } catch {
    return 0;
  }
}

export async function setTicketBalance(next: number): Promise<number> {
  const value = Math.max(0, Math.floor(next));
  await AsyncStorage.setItem(KEY, String(value));
  return value;
}

export async function addTickets(amount: number): Promise<number> {
  const current = await getTicketBalance();
  return setTicketBalance(current + Math.max(0, Math.floor(amount)));
}
