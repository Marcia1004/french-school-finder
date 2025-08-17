// app/api/schools/route.js
import { NextResponse } from "next/server";
import { SCHOOLS } from "../../../data/schools";

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const q = (searchParams.get("q") || "").toLowerCase();
  const city = searchParams.get("city") || "All";
  const sort = searchParams.get("sort") || "ratingDesc";

  // Filter
  let result = SCHOOLS.filter((s) => {
    const inQuery =
      q.length === 0 ||
      s.name.toLowerCase().includes(q) ||
      s.courses.join(" ").toLowerCase().includes(q) ||
      s.city.toLowerCase().includes(q);
    const inCity = city === "All" || s.city === city;
    return inQuery && inCity;
  });

  // Sort
  if (sort === "ratingDesc") result = [...result].sort((a, b) => b.rating - a.rating);
  if (sort === "alphaAsc") result = [...result].sort((a, b) => a.name.localeCompare(b.name));

  // Cache hint (revalidate on the fly, great for SWR)
  const res = NextResponse.json({ data: result });
  res.headers.set("Cache-Control", "public, s-maxage=60, stale-while-revalidate=600");
  return res;
}
