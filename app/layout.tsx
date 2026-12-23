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
            Submit a ticket
          </a>
          <details className="trafficNotice">
            <summary>Anonymous website statistics</summary>
            <p>
              Rupayon’s Mission Control counts page loads and ticket form opens
              on this website. It keeps five-minute totals for 30 days. The
              counters use no cookies and exclude personal identifiers, page
              URLs, résumés and form contents.
            </p>
            <p>
              We skip these counts when your browser signals Global Privacy
              Control or Do Not Track. The Job Saver extension does not send
              these counts.
            </p>
          </details>
        </footer>
        <script src="/mission-control.js" defer></script>
      </body>
    </html>
  );
}
