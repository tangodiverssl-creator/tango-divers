import type { ReactNode } from "react";
import { sitePages, type SitePage, type SitePath } from "@/content/pages.mts";

export function ContentPage({
  pathname,
  children,
}: {
  pathname: SitePath;
  children?: ReactNode;
}) {
  const page: SitePage = sitePages[pathname];

  return (
    <article className="space-y-4">
      <h1 className="text-3xl font-semibold">{page.title}</h1>
      {page.approval.status !== "approved" && (
        <p>
          <strong>{page.approval.status === "draft" ? "Draft" : "Verified"}.</strong>{" "}
          Pending publication approval.
        </p>
      )}
      {page.paragraphs.map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}
      {children}
    </article>
  );
}
