---
name: release-tag
description: Create an annotated release tag (vX.Y.Z) from the package.json version and CHANGELOG blurb, then push it to origin. Trigger on "/release-tag", "buat tag rilis", or "tag versi terbaru".
---

# Release Tag

Create annotated tag `vX.Y.Z` for the current HEAD in BPS Kaltara Design System, using the version from `package.json` and the summary from `CHANGELOG.md`, then push it to origin.

## Steps

1. **Read the target version**
   ```bash
   node -p "require('./package.json').version"
   ```
   Tag = `v` + this version.

2. **Check whether the tag exists**
   ```bash
   git tag -l "vX.Y.Z"
   ```
   If it exists, stop and inform the user; do not overwrite it.

3. **Check HEAD is synchronized with origin/main**
   ```bash
   git fetch origin && git status
   ```
   If HEAD is not on `main` or is behind/ahead of origin/main, inform the user and ask whether to proceed or sync first.

4. **Read the release blurb from CHANGELOG.md**
   Read section `## [X.Y.Z] - date` in `CHANGELOG.md` (the blurb immediately below the heading, before `### Added`/`### Changed`/etc.). Use it as the tag message body. If the section is absent, use the `### Added/Changed/Fixed/Breaking` headings as a short summary.

5. **Confirm with the user before pushing** (pushing a tag is shared and hard to reverse)
   Show the tag name, target commit and tag message. Ask for confirmation to push to origin.

6. **Create the annotated tag and push**
   ```bash
   git tag -a vX.Y.Z -m "$(cat <<'EOF'
   release: vX.Y.Z — <short title from the CHANGELOG blurb>

   <blurb or Added/Changed/Fixed/Breaking summary>
   EOF
   )"
   git push origin vX.Y.Z
   ```

7. Report the release link: `https://github.com/<owner>/<repo>/releases/tag/vX.Y.Z` (obtain owner/repo from `git remote get-url origin`).

## Notes

- Do not create a GitHub Release (only the git tag). If the user also requests GitHub release notes, run `gh release create vX.Y.Z --notes-from-tag` after pushing the tag.
- Do not run `bun run build:lib` or publish; these are outside this skill's scope.
