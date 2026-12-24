import {Html, Head, Main, NextScript} from 'next/document';
import {FONT_PRELOADS} from '../utils/fonts';

// The brand fonts (Inter for body, Space Grotesk for headings) are self-hosted
// under public/fonts/ and declared in styles/fonts.css, so no request leaves
// for a third party and no font stylesheet blocks rendering. Both files are
// preloaded here.
export default function Document() {
    return (
        <Html lang="en">
            <Head>
                {FONT_PRELOADS.map((href) => (
                    <link key={href} rel="preload" href={href} as="font" type="font/woff2" crossOrigin="anonymous"/>
                ))}
            </Head>
            <body>
                <Main/>
                <NextScript/>
            </body>
        </Html>
    );
}
