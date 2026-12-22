import type { Metadata } from "next";
import { MessageSquareWarning } from "lucide-react";
import { SiteNav } from "@/components/SiteNav";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL ||
      "https://all-in-one-resume-builder-job-assis.vercel.app"
  ),
  title: {
    default: "All in One Resume Builder and Job Assist Applier",
    template: "%s | All in One Resume"
  },
  description:
    "Free open-source resume builder, ATS readiness helper, cover letter generator, Chrome job saver, and application tracker.",
  openGraph: {
    title: "All in One Resume Builder and Job Assist Applier",
    description:
      "Build resumes, save jobs, tailor applications, export documents, and track job-search progress.",
    images: ["/hero-stock.jpg"]
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <SiteNav />
        {children}
        <footer className="siteFooter">
          <a
            href="https://rupayon-mission-control.rupayon123.chatgpt.site/report?project=resume-assistant&source=web"
            referrerPolicy="no-referrer"
          >
            <MessageSquareWarning size={16} aria-hidden="true" />
            Report an issue
          </a>
        </footer>
        <script src="/mission-control.js" defer></script>
      </body>
    </html>
  );
}
