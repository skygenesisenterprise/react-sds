import Script from "next/script";

/**
 * Optional first-party traffic instrumentation.
 *
 * Kept as a no-op unless the corresponding environment variables are set.
 * This component was inherited from the original documentation site and should
 * be replaced or removed when SDS-specific analytics are configured.
 */
export const SdsTraffic = () => {
    const propertyKey = process.env.NEXT_PUBLIC_SDS_TRAFFIC_KEY;
    const endpoint = process.env.NEXT_PUBLIC_SDS_TRAFFIC_ENDPOINT;

    if (!propertyKey || !endpoint) {
        return null;
    }

    return (
        <Script
            id="sds-traffic"
            strategy="afterInteractive"
            src={`${endpoint.replace(/\/+$/, "")}/traffic.js`}
            data-property-key={propertyKey}
            data-endpoint={endpoint.replace(/\/+$/, "")}
        />
    );
};
