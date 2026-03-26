import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta charSet="utf-8" />
        <meta name="description" content="NexAI — The fastest AI platform for scalable neural inference. 120K ops/sec, enterprise security, global edge network. Build the future today." />
        <meta name="keywords" content="AI platform, machine learning, neural inference, scalable AI, LLM, NexAI" />
        <meta property="og:title" content="NexAI — THE BEST AI PLATFORM EVER. Scalable." />
        <meta property="og:description" content="Neural inference at 120K ops/sec. Join 2M+ developers." />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
