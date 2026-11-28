import { createHmac, timingSafeEqual } from "crypto";

// Signed unsubscribe links: only someone with the link from their email can opt that account out.
export function unsubscribeToken(userId: string) {
  return createHmac("sha256", process.env.UNSUBSCRIBE_SECRET!).update(userId).digest("hex").slice(0, 32);
}

export function validUnsubscribeToken(userId: string, token: string) {
  const expected = Buffer.from(unsubscribeToken(userId));
  const given = Buffer.from(token);
  return expected.length === given.length && timingSafeEqual(expected, given);
}
