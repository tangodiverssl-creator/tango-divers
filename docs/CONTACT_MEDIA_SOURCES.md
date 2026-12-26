# Contact media sources

The Contact hero uses one temporary Pexels stock photograph in two local WebP crops. This is illustrative photography, **not** the Tango Divers premises, staff, business pin or a verified view from that pin. The preview displays a conditional disclosure. Both media records and file bytes require separate publication approval; the original JPEG remains only in ignored `tmp/phase06c/source/`.

| Media ID | Individual source and creator | Licence | Original | Local derivative | Rights and status |
| --- | --- | --- | --- | --- | --- |
| `contact-hero-desktop` | [Tangalle beach Sri Lanka drone view](https://www.pexels.com/photo/tangalle-beach-sri-lanka-drone-view-16508234/) by Malinda Bandara, Pexels | [Pexels Licence](https://www.pexels.com/license/); free website use and modification, attribution not required | `pexels-malindabandaralk-16508234.jpg`, 5464 × 3070, 3,156,860 B | `public/media/contact/hero/contact-hero.webp`, 1920 × 1080, 475,882 B | Temporary stock; draft. Person, property and trademark implications pending review. |
| `contact-hero-mobile` | Same individual photograph and creator | Same licence | Same source JPEG; no duplicate source download | `public/media/contact/hero/contact-hero-mobile.webp`, 1080 × 1440, 330,744 B | Temporary stock; draft. Same publication review. |

Retrieved 2026-12-23 from the photo page's own Pexels download link. Sharp quality 82, WebP, with a center desktop crop and a mobile crop from the center-right region containing both shore and water. The derivatives have no EXIF, GPS or ICC blocks. The Pexels licence allows online commercial use and modification but prohibits implied endorsement and redistribution as stock. Visual inspection identified visible buildings and a small distant sign; property and trademark review remains a publication blocker. The photographer's place tag says Tangalle, but neither that tag nor the photo establishes the client business location.

To replace either hero, inspect the new source and its rights, retain the reserved paths, update the corresponding record in `src/content/contact.mts`, and obtain new content and byte-bound media approvals. Replacing bytes invalidates a previous media fingerprint. Keep raw downloads and rights evidence out of `public/`, Git and Vercel deployment inputs.
