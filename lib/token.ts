import { NextResponse } from "next/server";

/**
 * ESGIN Token Supply Configuration
 *
 * Update the values below whenever the token supply changes.
 * Values are stored as plain numeric strings (no commas, spaces, quotes,
 * or symbols) so decimal precision is preserved without rounding or truncation.
 */
export const TOKEN_METRICS = {
    TOTAL_SUPPLY: "1000000000",
    CIRCULATING_SUPPLY: "2201606.93299997",
} as const;

export type SupplyType = "total" | "circulating";

export const SUPPLY_RESPONSE_HEADERS = {
    "Content-Type": "text/plain; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
} as const;

const VALID_JSON_NUMBER_REGEX = /^(?:0|[1-9]\d*)(?:\.\d+)?$/;

/**
 * Validates and formats a configured supply value as an exact JSON number string.
 */
export function formatSupplyValue(value: string | number): string {
    const normalized = (typeof value === "number" ? String(value) : value).trim();

    if (!VALID_JSON_NUMBER_REGEX.test(normalized)) {
        throw new Error(`Invalid token supply value: "${normalized}"`);
    }

    return normalized;
}

/**
 * Returns the exact supply value string for the given supply type.
 */
export function getSupplyValue(type: SupplyType): string {
    const rawValue =
        type === "total"
            ? TOKEN_METRICS.TOTAL_SUPPLY
            : TOKEN_METRICS.CIRCULATING_SUPPLY;

    return formatSupplyValue(rawValue);
}

/**
 * Builds an HTTP 200 plain-text response containing only the numeric supply value.
 */
export function createSupplyResponse(type: SupplyType): NextResponse {
    return new NextResponse(getSupplyValue(type), {
        status: 200,
        headers: SUPPLY_RESPONSE_HEADERS,
    });
}
