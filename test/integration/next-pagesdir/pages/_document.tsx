import { Html, Head, Main, NextScript } from "next/document";
import type { DocumentProps } from "next/document";
import { sdsDocumentApi, augmentDocumentWithEmotionCache } from "./_app";

const { augmentDocumentForSDS, getColorSchemeHtmlAttributes } = sdsDocumentApi;

export default function Document(props: DocumentProps) {
    return (
        <Html {...getColorSchemeHtmlAttributes(props)}>
            <Head />
            <body>
                <Main />
                <NextScript />
            </body>
        </Html>
    );
}

augmentDocumentForSDS(Document);

augmentDocumentWithEmotionCache(Document);
