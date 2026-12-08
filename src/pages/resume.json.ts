import type { APIRoute } from "astro";
import { jsonResume } from "../lib/profile";

export const GET: APIRoute = () =>
  new Response(JSON.stringify(jsonResume(), null, 2), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
