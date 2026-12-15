import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami.github.io under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objGovernedActorBusiness = defineObject({
  apiName: "GovernedActorBusiness",
  displayName: "Governed Actor Business",
  pluralDisplayName: "Governed Actor Businesses",
  description: "A single implemented business entity registered in the fleet's source-of-truth registry.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    businessName: str(),
    status: str(),
    registryVersion: int(),
    lastSyncedAt: ts(),
    surfaceId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCatalogSurface = defineObject({
  apiName: "CatalogSurface",
  displayName: "Catalog Surface",
  pluralDisplayName: "Catalog Surfaces",
  description: "The generated static HTML page that renders the fleet catalog from registry data.",
  primaryKeyPropertyApiName: "surfaceId",
  titlePropertyApiName: "surfaceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    surfaceId: str(),
    generatedAt: ts(),
    sourceRegistryHash: str(),
    isDriftFree: bool(),
    designSystemVersion: str(),
    pipelineId: str(),
    harnessId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegistryEntry = defineObject({
  apiName: "RegistryEntry",
  displayName: "Registry Entry",
  pluralDisplayName: "Registry Entrys",
  description: "A single record within the kotoba-lang/industry registry EDN source file.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    ednPath: str(),
    schemaVersion: int(),
    isValid: bool(),
    registeredAt: ts(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGenerationPipeline = defineObject({
  apiName: "GenerationPipeline",
  displayName: "Generation Pipeline",
  pluralDisplayName: "Generation Pipelines",
  description: "The nbb-based pipeline that transforms registry data into the static catalog HTML.",
  primaryKeyPropertyApiName: "pipelineId",
  titlePropertyApiName: "pipelineId",
  implementsInterfaces: interfaceMapping,
  properties: {
    pipelineId: str(),
    triggerType: str(),
    startedAt: ts(),
    completedAt: ts(),
    exitCode: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVerificationHarness = defineObject({
  apiName: "VerificationHarness",
  displayName: "Verification Harness",
  pluralDisplayName: "Verification Harnesses",
  description: "The headless test harness that validates catalog consistency against the registry.",
  primaryKeyPropertyApiName: "harnessId",
  titlePropertyApiName: "harnessId",
  implementsInterfaces: interfaceMapping,
  properties: {
    harnessId: str(),
    passed: bool(),
    checkCount: int(),
    failureCount: int(),
    ranAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDesignSystemComponent = defineObject({
  apiName: "DesignSystemComponent",
  displayName: "Design System Component",
  pluralDisplayName: "Design System Components",
  description: "A reusable UI component from the DADS (Digital Agency Design System) library.",
  primaryKeyPropertyApiName: "componentId",
  titlePropertyApiName: "componentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    componentId: str(),
    componentName: str(),
    isUsedInCatalog: bool(),
    libraryVersion: str(),
    lastUpdated: ts(),
    surfaceId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBusinessHasRegistryEntry = defineLink({
  apiName: "businessHasRegistryEntry",
  one: {
    object: objGovernedActorBusiness,
    metadata: {
      apiName: "registryEntries",
      displayName: "registryEntries",
      pluralDisplayName: "registryEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegistryEntry,
    metadata: {
      apiName: "businessRecord",
      displayName: "businessRecord",
      pluralDisplayName: "businessRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCatalogSurfaceRendersBusiness = defineLink({
  apiName: "catalogSurfaceRendersBusiness",
  one: {
    object: objCatalogSurface,
    metadata: {
      apiName: "renderedBusinesses",
      displayName: "renderedBusinesses",
      pluralDisplayName: "renderedBusinesses",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernedActorBusiness,
    metadata: {
      apiName: "surfaceRecord",
      displayName: "surfaceRecord",
      pluralDisplayName: "surfaceRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "surfaceId",
});

export const linkGenerationPipelineProducesSurface = defineLink({
  apiName: "generationPipelineProducesSurface",
  one: {
    object: objGenerationPipeline,
    metadata: {
      apiName: "producedSurfaces",
      displayName: "producedSurfaces",
      pluralDisplayName: "producedSurfaces",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCatalogSurface,
    metadata: {
      apiName: "pipelineRecord",
      displayName: "pipelineRecord",
      pluralDisplayName: "pipelineRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "pipelineId",
});

export const linkVerificationHarnessChecksSurface = defineLink({
  apiName: "verificationHarnessChecksSurface",
  one: {
    object: objVerificationHarness,
    metadata: {
      apiName: "checkedSurfaces",
      displayName: "checkedSurfaces",
      pluralDisplayName: "checkedSurfaces",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCatalogSurface,
    metadata: {
      apiName: "harnessRecord",
      displayName: "harnessRecord",
      pluralDisplayName: "harnessRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "harnessId",
});

export const linkCatalogSurfaceUsesComponent = defineLink({
  apiName: "catalogSurfaceUsesComponent",
  one: {
    object: objCatalogSurface,
    metadata: {
      apiName: "usedComponents",
      displayName: "usedComponents",
      pluralDisplayName: "usedComponents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDesignSystemComponent,
    metadata: {
      apiName: "surfaceRecord",
      displayName: "surfaceRecord",
      pluralDisplayName: "surfaceRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "surfaceId",
});

export const actionRegisterGovernedActor = defineCreateObjectAction({
  objectType: objGovernedActorBusiness,
  apiName: "register-governed-actor",
  displayName: "Register Governed Actor",
  description: "Adds a new governed-actor business entry to the fleet registry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    businessName: reqStr(),
    status: reqStr(),
    registryVersion: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegenerateCatalogSurface = defineCreateObjectAction({
  objectType: objCatalogSurface,
  apiName: "regenerate-catalog-surface",
  displayName: "Regenerate Catalog Surface",
  description: "Triggers a full regeneration of the static catalog HTML from current registry data.",
  status: "active",
  parameterConfiguration: {
    surfaceId: reqStr(),
    generatedAt: reqTs(),
    sourceRegistryHash: reqStr(),
    isDriftFree: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunVerificationHarness = defineCreateObjectAction({
  objectType: objVerificationHarness,
  apiName: "run-verification-harness",
  displayName: "Run Verification Harness",
  description: "Executes the headless verification to confirm catalog-registry consistency.",
  status: "active",
  parameterConfiguration: {
    harnessId: reqStr(),
    passed: reqBool(),
    checkCount: reqInt(),
    failureCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeprecateRegistryEntry = defineCreateObjectAction({
  objectType: objRegistryEntry,
  apiName: "deprecate-registry-entry",
  displayName: "Deprecate Registry Entry",
  description: "Marks a registry entry as deprecated without removing it from the source of truth.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    ednPath: reqStr(),
    schemaVersion: reqInt(),
    isValid: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteDesignSystemComponent = defineCreateObjectAction({
  objectType: objDesignSystemComponent,
  apiName: "promote-design-system-component",
  displayName: "Promote Design System Component",
  description: "Marks a DADS component as approved for use in the catalog surface.",
  status: "active",
  parameterConfiguration: {
    componentId: reqStr(),
    componentName: reqStr(),
    isUsedInCatalog: reqBool(),
    libraryVersion: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
