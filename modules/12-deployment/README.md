[Home](../../README.md) · [Study guide](../../GUIDE.md)

# Deployment and caching

The build produces static assets in dist.

## Worked example

Serve the generated root, preserving projects and the stylesheet path. These bundles do not use content hashes.

## Try it

Should app.js be cached forever?

<details><summary>Solution and interview takeaway</summary>

No. Revalidate stable URLs or introduce hashed asset names before immutable caching.

</details>
