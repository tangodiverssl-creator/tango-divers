"use client";
import { useState, type ReactNode } from "react";

export function ReviewReader({ reviews }: { reviews: readonly ReactNode[] }) {
  const [selectedCustomerReviewIndex, setSelectedCustomerReviewIndex] = useState(0);
  return <><div aria-live="polite" aria-atomic="true">{reviews[selectedCustomerReviewIndex]}</div>
    {reviews.length > 1 && <div className="review-controls"><button type="button" className="icon-button" aria-label="Previous customer review" onClick={() => setSelectedCustomerReviewIndex((index) => (index - 1 + reviews.length) % reviews.length)}>←</button><span>{selectedCustomerReviewIndex + 1} / {reviews.length}</span><button type="button" className="icon-button" aria-label="Next customer review" onClick={() => setSelectedCustomerReviewIndex((index) => (index + 1) % reviews.length)}>→</button></div>}
  </>;
}
