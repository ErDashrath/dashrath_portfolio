import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import Script from 'next/script';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Dashrath Parekar — AI Engineer',
  description:
    'Junior AI Developer at Magna Data, Pune. I build AI agents and assistants, connect them safely to business systems, and make them fast and cheap to run, with measured results.',
  keywords: [
    'AI Engineer',
    'LLMOps',
    'RAG',
    'Agentic Systems',
    'MCP',
    'llama.cpp',
    'LangChain',
    'LangGraph',
    'Machine Learning',
    'Dashrath Parekar',
  ],
  authors: [{ name: 'Dashrath Parekar' }],
  openGraph: {
    title: 'Dashrath Parekar — AI Engineer',
    description:
      'AI engineer building AI agents, RAG and evals, and fast local inference. Junior AI Developer at Magna Data.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`scroll-smooth ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <meta name="theme-color" content="#0a0a0a" />
      </head>
      <body className="bg-[#0a0a0a] text-zinc-300 antialiased font-sans">
        {children}
        <Script
          src="https://avatar.nomineelife.com/echoai-widget.js?v=2"
          data-token="ew_pvguj07ymNOAQsXBjF69uw"
          data-profile="e74be6be-7df0-47f8-94f9-b4e4594bc5da"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
