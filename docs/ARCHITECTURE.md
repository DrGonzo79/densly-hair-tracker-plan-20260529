# Architecture — Densly

## System overview
Densly is a privacy-first image-analysis SaaS: web/mobile capture client, API backend, image-processing pipeline, model inference service, report generator, and analytics/observability layer.

## Components
- Client: guided capture workflow, local previews, quality feedback, timeline dashboard.
- API: auth, billing, consent, treatment-plan metadata, signed upload URLs.
- Object storage: encrypted original images and derived masks/heatmaps with lifecycle policies.
- Processing queue: normalize images, detect viewpoint, align to baseline, segment scalp/hair regions.
- Inference service: density scoring by zone, confidence intervals, model versioning.
- Report service: HTML/PDF generation for doctor-ready summaries.
- Observability: repeatability QA, capture rejection analytics, model drift dashboards.

## AI/model strategy
Start with deterministic capture QA plus off-the-shelf segmentation/facial-landmark models. Fine-tune only after collecting consented, diverse image sets. Every output should carry confidence and model version. The first model milestone is repeatability, not absolute medical accuracy.

## Security/privacy
- Encrypt images at rest and in transit.
- Store image assets separately from PII.
- Signed URLs with short expiry.
- User-controlled deletion and export.
- Consent gates for any anonymized training use.
- Audit logs for clinic/admin access.

## Integration strategy
- Stripe for billing.
- Email/SMS reminders for monthly capture.
- PDF export/share links for clinicians.
- Later: clinic EMR-friendly export, not direct EMR integration on day one.

## Observability SLOs
- 99.5% app availability.
- PDF generation under 30 seconds p95.
- Accepted same-session repeatability delta under 5% median.
- Capture-quality rejection under 30% after onboarding.
