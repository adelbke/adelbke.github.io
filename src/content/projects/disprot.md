---
name: DisProt
kind: platform
year: "2023 – now"
order: 1
href: https://disprot.org
stack: [NestJS, Angular, Python, MongoDB]
---

The main manually curated database of intrinsically disordered proteins. Over three years, with requirements changing along the way, I moved it off its legacy system without downtime for curators. A single 7,000-line backend file, whose endpoints did several things at once and hid their logic in branches three callbacks deep, became a structured API. The database, which copied whole collections to preserve each past dataset release, became single collections with per-document versioning.
