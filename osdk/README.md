<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-cloud-itonami.github.io — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-github-i-v1`
- **Display Name**: Fleet Catalog Governance
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `fleetCatalogGovernanceToRepositoryAnchor` -> `gov.RepositoryAnchor`, `fleetCatalogGovernanceToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `RegistryEntry` (PK: `entityId`) — A machine-readable record in the kotoba-lang/industry fleet registry representing a governed-actor business or product surface.
- `DesignSystemComponent` (PK: `entityId`) — A reusable UI component from the jp-go-digital-design-system library that can be promoted into the catalog surface.
- `GenerationPipeline` (PK: `entityId`) — The nbb/scittle pipeline that regenerates index.html from the registry source of truth.
- `VerificationHarness` (PK: `entityId`) — A headless harness (web/verify_catalog.cljk) that validates catalog consistency against the registry.
- `GovernedActorBusiness` (PK: `entityId`) — A governed-actor business entity registered in the fleet, representing an autonomous or semi-autonomous operational unit.
- `CatalogSurface` (PK: `entityId`) — A rendered surface on the cloud-itonami.github.io Pages site that displays governed-actor businesses and design-system components.
