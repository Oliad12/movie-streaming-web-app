
import { Outfit, Ovo } from "next/font/google";
import "./globals.css";
import { Toaster } from 'sonner';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ThemeProvider } from "@/components/theme-provider";
import ReduxProvider from "@/components/ReduxProvider";
import { ClerkProvider } from "@clerk/nextjs";



const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const ovo = Ovo({
  subsets: ["latin"],
  weight: ["400"],
});
export const Metadata = {
  title: "movieApp",
  description: "A clean and elegant movie streaming web app",
  icon: "https://imgs.search.brave.com/xaW0Db2L0DdIhCGKexlVwBSYLS1uX2m-OQm9ifg4yEM/rs:fit:980:856:1/g:ce/aHR0cDovL2Nkbi5v/bmxpbmV3ZWJmb250/cy5jb20vc3ZnL2lt/Z181MDMzNTgucG5n",
};

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
      <html lang="en" suppressHydrationWarning>
        <body className={`${outfit.className} ${ovo.className} flex flex-col min-h-screen`}>
          <ReduxProvider>
            <ThemeProvider
              attribute="class"
              defaultTheme="system"
              enableSystem
              disableTransitionOnChange>
              <Navbar />
                <main className="flex-grow">{children}</main>
              <Toaster richColors position="top-right" utoClose={3000} theme="dark" />
              <Footer />
            </ThemeProvider>
          </ReduxProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
