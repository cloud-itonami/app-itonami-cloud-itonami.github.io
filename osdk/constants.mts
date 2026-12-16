export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami.github.io" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-github-i-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.fleetcataloggovernance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiGithubIo" as const;
export const ONTOLOGY_DISPLAY_NAME = "Fleet Catalog Governance" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the cloud-itonami fleet catalog — governing registry entries, design-system components, generation pipelines, verification harnesses, and governed actors that produce the static Pages sit" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "fleetCatalogGovernanceToRepositoryAnchor",
    "fromObject": "RegistryEntry",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "fleetCatalogGovernanceToCanonicalParent",
    "fromObject": "RegistryEntry",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/fleet-catalog-governance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RegistryEntry": "entityId",
  "DesignSystemComponent": "entityId",
  "GenerationPipeline": "entityId",
  "VerificationHarness": "entityId",
  "GovernedActorBusiness": "entityId",
  "CatalogSurface": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "deprecate-registry-entry": {
    "objectType": "RegistryEntry",
    "primaryKey": "entityId"
  },
  "promote-design-system-component": {
    "objectType": "DesignSystemComponent",
    "primaryKey": "entityId"
  },
  "regenerate-catalog-surface": {
    "objectType": "CatalogSurface",
    "primaryKey": "entityId"
  },
  "register-governed-actor": {
    "objectType": "GovernedActorBusiness",
    "primaryKey": "entityId"
  },
  "run-verification-harness": {
    "objectType": "VerificationHarness",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
