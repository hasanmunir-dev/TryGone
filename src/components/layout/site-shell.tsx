import { Suspense } from "react";
import { Toaster } from "sonner";

import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { MotionProvider } from "@/components/motion/motion-provider";

/** Header, main landmark and footer shared by every public page. */
export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <MotionProvider>
      {/* The header reads the pathname, which may not be known for unlisted dynamic routes. */}
      <Suspense>
        <Header />
      </Suspense>
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>
      <Footer />
      <Toaster position="bottom-right" richColors closeButton />
    </MotionProvider>
  );
}
