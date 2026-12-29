# Designo

A design agency's site: a Frontend Mentor challenge, built full-stack. The rules in the parent folder's `CLAUDE.md` apply. This file adds what is specific to this app and wins where the two differ.

- **Design:** the Figma file in the parent's `designs/designo`. Never copy it into this repository. Its tokens are in `src/app-config/site.css`: `type-*` for text, which also handles Arabic
- **A new project** needs `src/lib/constants/site.ts`, its words in both `site.json` files, and a 700 × 640 picture in `public/projects`
- **People:** no pictures of women on this site, by the owner's wish. The design's photos and two drawings were changed for it
- **Messages** are written only through `designo.send_message`. `designo.staff` says who may read them
- **Motion:** pictures `bloom`, words `reveal`, both through `Reveal`. The first panel uses `bloom-in`. The inbox doesn't move
- **Database:** the `designo` schema of the shared `portfolio` project. Migrations go through that project's own history, with names starting `designo_`
