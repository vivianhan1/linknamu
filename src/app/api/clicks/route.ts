import { connection } from "next/server";
import { links } from "@/data/profile";
import { getClickCounts } from "@/lib/clicks";

export async function GET() {
  await connection(); // 빌드 시점 값으로 굳지 않도록 요청마다 조회합니다.

  try {
    return Response.json(await getClickCounts(links.map((link) => link.id)));
  } catch (error) {
    console.error("클릭 수 조회 실패:", error);
    return Response.json({ error: "클릭 수를 불러오지 못했습니다." }, { status: 503 });
  }
}
