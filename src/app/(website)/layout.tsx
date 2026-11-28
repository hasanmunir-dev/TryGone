import { SiteShell } from "@/components/layout/site-shell";

export default function WebsiteLayout({ children }: LayoutProps<"/">) {
  return <SiteShell>{children}</SiteShell>;
}
