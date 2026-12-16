import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import { packageMedia } from "@/config/media.mts";
import { isPublicBuild } from "@/config/deployment.mts";
import { publicationRecords } from "@/content/records.mts";
import { packagesPageContent } from "@/content/packages.mts";
import { EditorialMedia } from "@/components/home/editorial-media";
import { ActionLink } from "@/components/ui/action-link";
import { buildWhatsAppEnquiryUrl } from "@/lib/whatsapp.mts";
import { formatPackagePrice } from "@/lib/package-price.mts";
import type { DivePackage } from "@/types/content";

function PackagesHero() {
  const desktop = packageMedia["hero-desktop"];
  const mobile = packageMedia["hero-mobile"];
  const hasDesktop = existsSync(join(process.cwd(), "public", desktop));
  const hasMobile = existsSync(join(process.cwd(), "public", mobile));
  return <section className="packages-hero dark-section" aria-labelledby="packages-heading">
    {(hasDesktop || hasMobile) && <picture className="packages-hero-media">
      {hasMobile && <source media="(max-width: 767px)" srcSet={mobile} />}
      <Image src={hasDesktop ? desktop : mobile} alt="" fill sizes="100vw" priority unoptimized />
    </picture>}
    <div className="container packages-hero-copy"><h1 id="packages-heading">{packagesPageContent.heroHeading}</h1><p>{packagesPageContent.heroDescription}</p>
      {!isPublicBuild() && <p className="packages-draft-note">{packagesPageContent.labels.draftNotice}</p>}
    </div>
  </section>;
}

function PackageDetails({ divePackage }: { divePackage: DivePackage }) {
  return <details className="package-details"><summary><span className="package-details-show">{packagesPageContent.labels.details}</span><span className="package-details-hide">{packagesPageContent.labels.hideDetails}</span></summary><div className="package-details-body">
    <p>{divePackage.detailedDescription ?? divePackage.description}</p>
    {divePackage.specialLocations?.length ? <div><h3>{packagesPageContent.labels.specialLocations}</h3><ul>{divePackage.specialLocations.map((location) => <li key={location.name}>{location.name}{location.status === "illustrative" && ` (${packagesPageContent.labels.illustrativeLocation})`}</li>)}</ul></div> : null}
    {divePackage.underwaterDurationMinutes !== undefined && <p>Verified underwater duration: {divePackage.underwaterDurationMinutes} minutes</p>}
    {divePackage.diveCount !== undefined && <p>Number of dives: {divePackage.diveCount}</p>}
    {divePackage.depthMetres && <p>Verified depth range: {divePackage.depthMetres.min}–{divePackage.depthMetres.max} metres</p>}
    {divePackage.inclusions.length > 0 ? <div><h3>{packagesPageContent.labels.inclusions}</h3><ul>{divePackage.inclusions.map((detail) => <li key={detail}>{detail}</li>)}</ul></div> : !isPublicBuild() && <p>{packagesPageContent.labels.pendingInclusions}</p>}
    {divePackage.exclusions?.length ? <div><h3>{packagesPageContent.labels.exclusions}</h3><ul>{divePackage.exclusions.map((detail) => <li key={detail}>{detail}</li>)}</ul></div> : !isPublicBuild() && <p>{packagesPageContent.labels.pendingExclusions}</p>}
    {divePackage.eligibility ? <p>Eligibility: {divePackage.eligibility}</p> : !isPublicBuild() && <p>{packagesPageContent.labels.pendingEligibility}</p>}
    {divePackage.certificationRequirements && <p>Certification: {divePackage.certificationRequirements}</p>}
    {divePackage.importantInformation && <p>{divePackage.importantInformation}</p>}
    {divePackage.mediaSlugs.slice(1).some((slug) => publicationRecords.galleryMedia.some((media) => media.slug === slug && existsSync(join(process.cwd(), "public", media.source)))) && <div className="package-additional-media">{divePackage.mediaSlugs.slice(1).map((slug) => <EditorialMedia key={slug} mediaSlug={slug} />)}</div>}
  </div></details>;
}

function PackageSection({ divePackage, index }: { divePackage: DivePackage; index: number }) {
  const coverSlug = divePackage.mediaSlugs[0];
  return <section className={`package-section ${index % 2 ? "package-section--reverse" : ""}`} id={divePackage.slug} aria-labelledby={`${divePackage.slug}-heading`}><div className="container package-grid">
    <EditorialMedia mediaSlug={coverSlug} className="package-cover" sizes="(max-width: 767px) 100vw, 50vw" />
    <div className="package-copy"><p className="package-category">{divePackage.experienceCategory}</p><h2 id={`${divePackage.slug}-heading`}>{divePackage.name}</h2><p className="package-description">{divePackage.description}</p>
      {divePackage.demonstration && <p className="draft-label">{packagesPageContent.labels.illustrativePackage}</p>}
      <dl className="package-facts">{divePackage.experienceDurationMinutes !== undefined && <div><dt>{packagesPageContent.labels.duration}</dt><dd>{divePackage.experienceDurationMinutes / 60} hours</dd></div>}{divePackage.locationCount !== undefined && <div><dt>{divePackage.demonstration ? packagesPageContent.labels.locationCount : packagesPageContent.labels.verifiedLocationCount}</dt><dd>{divePackage.locationCount}</dd></div>}</dl>
      {divePackage.experienceDurationMinutes !== undefined && <p className="package-duration-note">{packagesPageContent.labels.durationNote}</p>}
      <div className="package-prices"><p className="package-primary-price">{formatPackagePrice(divePackage.internationalPrice)}{divePackage.internationalPrice?.kind === "fixed" && <span> / {divePackage.pricingUnit ?? "person"}</span>}</p><p>{packagesPageContent.labels.localPrice}: {formatPackagePrice(divePackage.localPrice)}{divePackage.localPrice?.kind === "fixed" && ` / ${divePackage.pricingUnit ?? "person"}`}</p>{divePackage.demonstration && <p className="draft-label">{packagesPageContent.labels.illustrativePrice}</p>}</div>
      <ActionLink href={buildWhatsAppEnquiryUrl({ kind: "package", packageName: divePackage.name })}>Enquire about {divePackage.name}</ActionLink>
      <PackageDetails divePackage={divePackage} />
    </div>
  </div></section>;
}

export function PackagesPage() {
  const divePackages = publicationRecords.divePackages.filter((record) => !isPublicBuild() || record.approval.status === "approved").toSorted((a, b) => (a.displayOrder ?? 999) - (b.displayOrder ?? 999));
  return <><PackagesHero /><section className="packages-intro container"><h2>{packagesPageContent.introductionHeading}</h2><p>{packagesPageContent.introductionDescription}</p></section>
    {divePackages.map((divePackage, index) => <PackageSection key={divePackage.slug} divePackage={divePackage} index={index} />)}
    <section className="packages-final dark-section"><div className="container"><h2>{packagesPageContent.finalHeading}</h2><p>{packagesPageContent.finalDescription}</p><ActionLink href={buildWhatsAppEnquiryUrl()}>{packagesPageContent.labels.finalCta}</ActionLink></div></section>
  </>;
}
