import { createMcpRoute } from "@/capability/kit";
import { capability } from "@/capability/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

export const { POST, GET, DELETE } = createMcpRoute(capability);
