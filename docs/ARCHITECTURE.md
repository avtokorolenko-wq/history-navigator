# Initial Architecture

## 1. Product shape

History Navigator starts as an installable web application. The same application should work in modern desktop and Android browsers. A PWA is preferred for the first release because it avoids requiring separate native applications.

The first release is deliberately narrow: a small, researchable pilot area of Voronezh in 1899.

## 2. High-level components

```text
Browser / Installed PWA
        |
        v
Frontend (TypeScript + Three.js)
        |
        v
Backend API (Python + FastAPI)
        |
        +---- PostgreSQL + PostGIS
        |
        +---- Approved historical data and asset storage
```

### Frontend

Responsibilities:

- render the 3D scene;
- provide camera navigation and, later, walking mode;
- load terrain, streets, footprints, and approved 3D assets;
- display object information, sources, attribution, and confidence;
- provide contribution and review interfaces in later milestones.

Three.js is the initial 3D rendering choice. Keep rendering code separate from historical data and business rules.

### GIS and historical data preparation

QGIS is the initial desktop tool for georeferencing historical maps and preparing spatial data.

The historical map is a source, not automatically a perfectly accurate modern coordinate dataset. Record georeferencing assumptions, control points, transformations, and known distortions.

### Backend

FastAPI is the proposed API layer. It will eventually handle:

- reading approved historical objects and datasets;
- user accounts and roles;
- submissions and moderation;
- source and attribution metadata;
- revision history.

The first prototype may use static, version-controlled data before the full API is introduced.

### Database

PostgreSQL with PostGIS is the planned store for spatial objects and their metadata. Database migrations must be version-controlled.

### 3D assets

Blender is the proposed authoring tool. Runtime assets should be optimized for browser delivery. Original working files and exported runtime files should be distinguished.

## 3. Historical object record

A historical object should eventually include fields equivalent to:

- stable identifier;
- object type;
- name and alternative names;
- geometry or spatial reference;
- valid historical date range;
- evidence confidence (A/B/C/D);
- evidence notes;
- source references;
- creator and contributor attribution;
- asset references and licenses;
- moderation status;
- revision history.

The exact database schema will be designed after the pilot data model is tested.

## 4. Moderation lifecycle

Proposed lifecycle:

```text
Draft -> Submitted -> In review -> Approved -> Published
                       |             |
                       v             v
                    Changes       Superseded
                    requested
```

Rejected submissions remain traceable where appropriate, with a reason. Only approved material is loaded into the public historical world.

## 5. Repository and asset strategy

GitHub is the source of truth for application code, documentation, schemas, small text datasets, and review history.

Do not store a growing archive of large scans, photographs, textures, or 3D binaries directly in ordinary Git history. Before adding such files, select an appropriate storage approach (for example, Git LFS or object storage) and document licensing and backup requirements.

Never commit secrets. Use environment variables and deployment secrets.

## 6. Deployment direction

The intended first deployment target is a VPS, with HTTPS for PWA installation and secure API access.

A future CI workflow can run formatting, linting, tests, and build checks on GitHub Actions. Deployment should happen only after the build is reproducible and secrets are configured safely.

## 7. Non-goals for the first milestone

- reconstructing all of Voronezh;
- a complete Russia or world map;
- unrestricted public editing of the live scene;
- photorealistic modelling of every building;
- a full global time-travel engine.

The first milestone should prove that a small historical area can be reconstructed, sourced, reviewed, and explored.
