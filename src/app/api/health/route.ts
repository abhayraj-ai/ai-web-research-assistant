import { createHealthRoute } from "@/capability/kit";
import { capability } from "@/capability/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const GET = createHealthRoute(capability);
