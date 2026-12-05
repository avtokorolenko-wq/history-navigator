# History Navigator

**History Navigator** is an open, source-based project for exploring the past through an interactive 3D world.

The first pilot is **Voronezh, Russian Empire, 1899**. The goal is to reconstruct a small, verifiable part of the historical city and gradually make it explorable in a browser on desktop and Android.

> Historical accuracy comes before visual spectacle. Documented facts, reasoned reconstructions, and artistic assumptions must always be distinguishable.

## Project principles

- **Evidence first:** every historical object should have sources and a stated confidence level.
- **Transparent reconstruction:** clearly distinguish documented objects from inferred or illustrative ones.
- **Open collaboration:** researchers, cartographers, 3D artists, and developers can contribute.
- **Moderation:** community submissions are reviewed before appearing in the public historical world.
- **Attribution:** preserve authorship, source references, licenses, and edit history.
- **Accessible experience:** begin with an installable Progressive Web App (PWA).

## Initial pilot

The first milestone is a small area of Voronezh as it existed in 1899:

1. Collect and catalogue historical maps, photographs, plans, and written sources.
2. Georeference the 1899 map and establish a coordinate reference for the pilot area.
3. Build the terrain, riverbank, streets, blocks, and building footprints.
4. Add a small set of historically researched 3D buildings.
5. Display source notes and reconstruction confidence for historical objects.
6. Add basic navigation in the browser.

The pilot area and its boundaries will be selected from the available historical source material. No unsupported building details should be presented as facts.

## Planned technology

The initial implementation is expected to use:

- **Frontend:** TypeScript, Three.js, and a PWA-capable web application.
- **GIS preparation:** QGIS for georeferencing and spatial data preparation.
- **3D assets:** Blender for detailed models when needed.
- **Backend:** Python with FastAPI.
- **Database:** PostgreSQL with PostGIS for spatial and historical records.
- **Source control and collaboration:** GitHub.

These are initial architectural choices and may be adjusted as the pilot is validated.

## Repository structure

```text
frontend/                 Browser application
backend/                  API and moderation services
historical-data/          Historical datasets and metadata
  voronezh-1899/
3d-assets/                Optimized 3D models and asset metadata
database/                 Database schema and migrations
docs/                     Architecture, research, and contribution rules
tests/                    Automated tests
deploy/                   Deployment configuration
.github/workflows/        CI workflows
```

Large binary assets (photographs, scans, textures, and 3D models) should not be committed casually. Their storage, licensing, and versioning strategy will be documented before the collection grows.

## Historical confidence levels

Every reconstructed object should carry one of these labels:

- **A — Direct evidence:** supported by a contemporary photograph, plan, drawing, or similarly direct source.
- **B — Strong reconstruction:** supported by multiple independent sources or a well-grounded historical plan.
- **C — Typological reconstruction:** inferred from comparable buildings, period standards, or indirect evidence.
- **D — Illustrative:** a clearly marked placeholder where reliable evidence is currently missing.

These labels describe the strength of evidence, not artistic quality.

## Contributing

Please read [CONTRIBUTING.md](CONTRIBUTING.md) and the [historical data policy](docs/HISTORICAL_DATA_POLICY.md) before submitting material.

## Current status

**Phase 0 — Project foundation.** Repository, principles, architecture, and research workflow are being established. No complete 3D reconstruction is claimed yet.

## License

The source code is intended to be released under the MIT License. Historical photographs, scans, maps, documents, and third-party 3D assets may have different rights and licenses; check each asset's metadata and attribution before reuse.
