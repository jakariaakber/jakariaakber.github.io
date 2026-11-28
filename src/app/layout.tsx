import type { Metadata } from "next";
import { site } from "@/data/site";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.siteUrl),
  title: {
    default: `${site.name} — ${site.shortTitle}`,
    template: `%s | ${site.name}`,
  },
  description:
    "Jakaria Akber builds practical AI-powered automations and Python solutions that help businesses reduce repetitive work, improve efficiency, and streamline operations.",
  keywords: [
    "AI Automation Developer",
    "Python Developer",
    "Workflow Automation",
    "n8n",
    "Business Process Automation",
    "Jakaria Akber",
  ],
  authors: [{ name: site.name }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.siteUrl,
    siteName: site.name,
    title: `${site.name} — ${site.shortTitle}`,
    description:
      "I build intelligent automations that save time and scale businesses.",
    images: [{ url: site.profilePhoto, width: 1024, height: 1024, alt: `Portrait of ${site.name}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.shortTitle}`,
    description:
      "I build intelligent automations that save time and scale businesses.",
    images: [site.profilePhoto],
  },
  robots: { index: true, follow: true },
};

/** Inline theme script — sets .dark before paint to avoid a flash. */
const themeScript = `(function(){try{var t=localStorage.getItem('ja-theme');if(t==='light'){document.documentElement.classList.remove('dark')}else if(t==='dark'){document.documentElement.classList.add('dark')}else if(window.matchMedia('(prefers-color-scheme: light)').matches){document.documentElement.classList.remove('dark')}else{document.documentElement.classList.add('dark')}}catch(e){document.documentElement.classList.add('dark')}})();`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.shortTitle,
  description: site.hero.description,
  email: site.email,
  url: site.siteUrl,
  image: `${site.siteUrl}${site.profilePhoto}`,
  knowsAbout: ["Python", "AI Workflow Automation", "n8n", "API Integration", "Business Process Automation"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <link rel="icon" href="/favicon.png?v=3" type="image/png" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png?v=2" />
      </head>
      <body>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
