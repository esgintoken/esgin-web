import { NextRequest, NextResponse } from "next/server";
import { createSupplyResponse, SupplyType } from "@/lib/token";

export const dynamic = "force-dynamic";

function isSupplyType(value: string | undefined): value is SupplyType {
    return value === "total" || value === "circulating";
}

export async function GET(request: NextRequest) {
    const query = request.nextUrl.searchParams.get("q")?.trim().toLowerCase();

    if (!isSupplyType(query)) {
        return new NextResponse(
            'Invalid query parameter "q". Expected "total" or "circulating".',
            {
                status: 400,
                headers: {
                    "Content-Type": "text/plain; charset=utf-8",
                    "Access-Control-Allow-Origin": "*",
                },
            }
        );
    }

    return createSupplyResponse(query);
}
