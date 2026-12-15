import Script from 'next/script';
import { siteMetadata } from './seo';
import '@fontsource-variable/rubik';
import '@fontsource-variable/lora';
import '@fontsource-variable/lora/wght-italic.css';
import './globals.css';
import './typography.css';
import './design.css';
import './motion.css';
import './library-backdrop.css';
import './account.css';
import LibraryBackdrop from './components/LibraryBackdrop';

export const metadata = siteMetadata;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  // Wallet extensions such as TokenPocket inject attributes on <html> before hydration.
  // Suppress only root attribute warnings; keep hydration checks for page content.
  return (
    <html lang="ru" suppressHydrationWarning>
      <body>
        <LibraryBackdrop />
        {children}
        <Script id="yandex-metrika" strategy="afterInteractive">
          {`(function(m,e,t,r,i,k,a){
            m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
            m[i].l=1*new Date();
            for (var j = 0; j < document.scripts.length; j++) {
              if (document.scripts[j].src === r) { return; }
            }
            k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)
          })(window, document, 'script', 'https://mc.yandex.ru/metrika/tag.js?id=115052070', 'ym');
          ym(115052070, 'init', {
            ssr:true, webvisor:true, clickmap:true, ecommerce:"dataLayer",
            referrer:document.referrer, url:location.href,
            accurateTrackBounce:true, trackLinks:true
          });`}
        </Script>
        <noscript>
          <div>
            <img src="https://mc.yandex.ru/watch/115052070" style={{ position: 'absolute', left: '-9999px' }} alt="" />
          </div>
        </noscript>
      </body>
    </html>
  );
}
