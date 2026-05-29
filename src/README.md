# Source Notes

This repository is a static build-plan/prototype, not a production app. A production Densly build would likely use:

- Next.js or React Native for guided capture and dashboard UX.
- Node/Python backend for signed uploads, billing, report generation, and model orchestration.
- Encrypted object storage for images.
- Queue-based image-processing pipeline.
- Segmentation/alignment model service with model versioning and repeatability tests.

First engineering milestone: prove same-session repeatability before expanding feature scope.
