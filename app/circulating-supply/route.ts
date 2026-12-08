import { createSupplyResponse } from "@/lib/token";

export const dynamic = "force-dynamic";

export async function GET() {
    return createSupplyResponse("circulating");
}
