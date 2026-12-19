import { getDb } from "./mongodb";

type ClickDoc = { _id: string; count: number };

export async function incrementClick(linkId: string) {
  await getDb()
    .collection<ClickDoc>("clicks")
    .updateOne({ _id: linkId }, { $inc: { count: 1 } }, { upsert: true });
}
