export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami.github.io" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-github-i-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.fleetcatalogregistry" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiGithubIo" as const;
export const ONTOLOGY_DISPLAY_NAME = "Fleet Catalog Registry Ontology" as const;
export const ONTOLOGY_SUMMARY = "Models the machine-readable registry of governed-actor business artifacts and the static catalog surface generated from it." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/fleet-catalog-registry-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "GovernedActorBusiness": "entityId",
  "CatalogSurface": "surfaceId",
  "RegistryEntry": "entryId",
  "GenerationPipeline": "pipelineId",
  "VerificationHarness": "harnessId",
  "DesignSystemComponent": "componentId"
} as const;
export const ACTION_BINDINGS = {
  "register-governed-actor": {
    "objectType": "GovernedActorBusiness",
    "primaryKey": "entityId"
  },
  "regenerate-catalog-surface": {
    "objectType": "CatalogSurface",
    "primaryKey": "surfaceId"
  },
  "run-verification-harness": {
    "objectType": "VerificationHarness",
    "primaryKey": "harnessId"
  },
  "deprecate-registry-entry": {
    "objectType": "RegistryEntry",
    "primaryKey": "entryId"
  },
  "promote-design-system-component": {
    "objectType": "DesignSystemComponent",
    "primaryKey": "componentId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
