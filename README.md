# not-my-types

Shared TypeScript types for the girlrobot ecosystem. Published to GitHub Packages as `@leinadeez/not-my-types`.

## Exported types

| Type | Description |
|---|---|
| `Post` | Blog post with content blocks, tags, reactions, pinned/published flags |
| `ContentBlock` | Union type for all post content: `paragraph`, `image`, `gallery`, `isotope`, `list`, `video`, `embed`, `poll` |
| `GalleryImage` | `{ src, id, alt }` — used in gallery blocks |
| `IsotopeImage` | Extends `GalleryImage` with optional `label` |
| `Tag` | `{ id, name, slug }` |
| `Reactions` | `{ happy, sad, angry, laughing }` |
| `Page` | Static CMS page with slug, content blocks, nav order |
| `SiteLink` | `{ label, url, lang }` — used for links and socials |
| `SiteSettings` | Site title, tagline, favicon, links, socials, recommendations, RSS toggle, Twitch username, Steam ID |
| `Recommendation` | `{ name, url, description? }` |

## Installation

This package is published to GitHub Packages. You need a GitHub token with `read:packages` scope.

Add to your `.npmrc`:
```
@leinadeez:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
```

Then install:
```bash
pnpm add @leinadeez/not-my-types
```

