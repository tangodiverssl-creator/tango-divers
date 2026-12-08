import { homepageContent } from "@/content/homepage.mts";
import { publicationRecords } from "@/content/records.mts";
import { isPublicBuild } from "@/config/deployment.mts";
import { ReviewReader } from "./review-reader";
import { EditorialMedia } from "./editorial-media";

export function CustomerReviews() {
  const approvedHomepageTestimonials = publicationRecords.testimonials.filter((review) => review.approval.status === "approved" && !review.demonstration);
  if (isPublicBuild() && !approvedHomepageTestimonials.length) return null;
  const reviews = approvedHomepageTestimonials.map((review) => <figure key={review.slug} className="customer-review">
    <blockquote><p>{review.quote}</p></blockquote><figcaption>{review.attribution}
      {review.reviewDate && <time dateTime={review.reviewDate}> · {review.reviewDate}</time>}
      {review.sourceUrl && <a href={review.sourceUrl}> {review.sourceName ?? "Review source"}</a>}
      {review.sourceName && !review.sourceUrl && <span> · {review.sourceName}</span>}
      {review.rating !== undefined && review.sourceUrl && <span> · {review.rating} out of 5</span>}
    </figcaption>{review.portraitSlug && <EditorialMedia mediaSlug={review.portraitSlug} className="review-portrait" sizes="96px" />}
  </figure>);
  return <section className="home-section reviews-section" aria-labelledby="reviews-heading"><div className="container reviews-composition">
    <h2 id="reviews-heading">{homepageContent.reviews.heading}</h2>
    <div>{reviews.length ? reviews.length > 1 ? <ReviewReader reviews={reviews} /> : reviews[0] : <div className="review-placeholder"><p className="draft-label">Review section preview</p><p>Real customer stories belong here.</p><p>Genuine reviews will appear only after their source and publication permission have been confirmed. No testimonials or ratings have been supplied.</p></div>}</div>
  </div></section>;
}
