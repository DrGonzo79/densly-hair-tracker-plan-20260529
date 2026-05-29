# PRD — Densly Hair-Loss Progression Tracker

## Product vision
Densly turns monthly hair-loss selfies into consistent, zone-level progress evidence so treatment-active consumers can decide whether to continue, switch, or consult a clinician.

## ICP
Treatment-active hair-loss consumers aged 25-45 who use minoxidil, finasteride, supplements, PRP, laser caps, or transplant aftercare and already take progress photos.

## Jobs to be Done
- Track crown, temple, and frontal density over time.
- Remove lighting/angle/memory bias from treatment decisions.
- Generate a concise report for doctor or clinic conversations.
- Understand whether progress is meaningful or noise.

## MVP scope
1. Guided capture for front, crown, and side images.
2. Capture-quality checks: angle, lighting, blur, distance, hair wetness prompt.
3. Image alignment against prior month.
4. Zone-level density score and confidence band.
5. Monthly timeline and heatmap.
6. Doctor-ready PDF with method disclaimer and trend chart.
7. Privacy controls: delete account/images, export report, consent toggles.

## Non-goals for MVP
- Diagnosing alopecia type.
- Recommending prescription changes.
- Claiming treatment efficacy for brands.
- Marketplace for treatments.

## Data model
- User: id, consent flags, plan, timezone, deletion status.
- TreatmentPlan: treatment type, start date, dosage notes, adherence self-report.
- CaptureSession: date, device, lighting score, pose score, accepted/rejected.
- ImageAsset: signed URL, encrypted storage key, viewpoint, retention status.
- ZoneMeasurement: session id, zone, density score, confidence, model version.
- Report: period, deltas, chart assets, PDF URL, share token.

## Success metrics
- 70%+ users complete first 3-view baseline.
- 55%+ return for month-two capture.
- Same-session repeatability delta under 5% for accepted captures.
- 20%+ baseline users convert to Pro report.
- 10 clinic discovery calls by day 60; 2 paid pilots by day 90.
