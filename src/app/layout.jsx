import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "../components/navbar/Navbar";
import Footer from "../components/footer/Footer";
import { ThemeProvider } from "../context/ThemeContext";
import AuthProvider from "../components/AuthProvider/AuthProvider";
import { ToastProvider } from "../components/toast/ToastProvider";
import PageTransition from "../components/ui/PageTransition";
import ScrollTopButton from "../components/ui/ScrollTopButton";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata = {
  title: {
    default: "Writely — A journal of design, code & craft",
    template: "%s · Writely",
  },
  description:
    "Writely is an editorial blog about design, development and the craft of building things for the web. Read stories from the community or publish your own.",
  applicationName: "Writely",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${fraunces.variable}`}
      suppressHydrationWarning
    >
      <body>
        <a href="#main-content" className="skipLink">
          Skip to content
        </a>
        <ThemeProvider>
          <AuthProvider>
            <ToastProvider>
              <div className="site">
                <Navbar />
                <main id="main-content" className="siteMain">
                  <PageTransition>{children}</PageTransition>
                </main>
                <Footer />
              </div>
              <ScrollTopButton />
            </ToastProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
