import type { ReactNode } from "react";
import { Container } from "@/components/ui/container";
import { sitePages, type SitePage, type SitePath } from "@/content/pages.mts";

export function ContentPage({
  pathname,
  children,
  background,
}: {
  pathname: SitePath;
  children?: ReactNode;
  background?: ReactNode;
}) {
  const page: SitePage = sitePages[pathname];

  return (
    <article className={pathname === "/" ? "content-page home-presentation" : "content-page"}>
      {background}
      <Container>
        <div className={pathname === "/" ? "hero-copy" : undefined}>
        <h1>{page.title}</h1>
        {page.approval.status !== "approved" && (
          <p className="approval-notice">
            <strong>{page.approval.status === "draft" ? "Draft" : "Verified"}.</strong>{" "}
            Pending publication approval.
          </p>
        )}
        {page.paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
        {children}
        </div>
      </Container>
    </article>
  );
}
