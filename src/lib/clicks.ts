import { getDb } from "./mongodb";

type ClickDoc = { _id: string; count: number };

const clicks = () => getDb().collection<ClickDoc>("clicks");

/** 링크 ID별 클릭 수. 한 번도 클릭되지 않은 링크는 포함되지 않습니다. */
export async function getClickCounts(linkIds: string[]) {
  const docs = await clicks()
    .find({ _id: { $in: linkIds } })
    .toArray();
  return Object.fromEntries(docs.map((doc) => [doc._id, doc.count]));
}

/** 클릭 수를 1 늘리고, 늘어난 값을 돌려줍니다. */
export async function incrementClick(linkId: string) {
  const doc = await clicks().findOneAndUpdate(
    { _id: linkId },
    { $inc: { count: 1 } },
    { upsert: true, returnDocument: "after" },
  );
  return doc?.count ?? 1;
}
