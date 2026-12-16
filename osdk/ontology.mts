import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objRegistryEntry = defineObject({
  apiName: "RegistryEntry",
  displayName: "Registry Entry",
  pluralDisplayName: "Registry Entrys",
  description: "A machine-readable record in the kotoba-lang/industry fleet registry representing a governed-actor business or product surface.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entryName: str(),
    catalogSurface: str(),
    registryVersion: str(),
    isPublished: bool(),
    lastModified: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDesignSystemComponent = defineObject({
  apiName: "DesignSystemComponent",
  displayName: "Design System Component",
  pluralDisplayName: "Design System Components",
  description: "A reusable UI component from the jp-go-digital-design-system library that can be promoted into the catalog surface.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    componentName: str(),
    componentCategory: str(),
    isPromoted: bool(),
    promotedAt: ts(),
    usageCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGenerationPipeline = defineObject({
  apiName: "GenerationPipeline",
  displayName: "Generation Pipeline",
  pluralDisplayName: "Generation Pipelines",
  description: "The nbb/scittle pipeline that regenerates index.html from the registry source of truth.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pipelineName: str(),
    triggerSource: str(),
    isSuccessful: bool(),
    startedAt: ts(),
    durationSeconds: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVerificationHarness = defineObject({
  apiName: "VerificationHarness",
  displayName: "Verification Harness",
  pluralDisplayName: "Verification Harnesses",
  description: "A headless harness (web/verify_catalog.cljk) that validates catalog consistency against the registry.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    harnessName: str(),
    checkCount: int(),
    failureCount: int(),
    isPassing: bool(),
    lastRunAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernedActorBusiness = defineObject({
  apiName: "GovernedActorBusiness",
  displayName: "Governed Actor Business",
  pluralDisplayName: "Governed Actor Businesses",
  description: "A governed-actor business entity registered in the fleet, representing an autonomous or semi-autonomous operational unit.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorName: str(),
    registeredAt: ts(),
    statusLabel: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCatalogSurface = defineObject({
  apiName: "CatalogSurface",
  displayName: "Catalog Surface",
  pluralDisplayName: "Catalog Surfaces",
  description: "A rendered surface on the cloud-itonami.github.io Pages site that displays governed-actor businesses and design-system components.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    surfaceUrl: str(),
    surfaceTitle: str(),
    isActive: bool(),
    lastRegeneratedAt: ts(),
    entryCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRegistryEntryContainsGovernedActor = defineLink({
  apiName: "registryEntryContainsGovernedActor",
  one: {
    object: objRegistryEntry,
    metadata: {
      apiName: "governedActors",
      displayName: "governedActors",
      pluralDisplayName: "governedActors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernedActorBusiness,
    metadata: {
      apiName: "registryEntries",
      displayName: "registryEntries",
      pluralDisplayName: "registryEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDesignSystemComponentUsedBySurface = defineLink({
  apiName: "designSystemComponentUsedBySurface",
  one: {
    object: objDesignSystemComponent,
    metadata: {
      apiName: "catalogSurfaces",
      displayName: "catalogSurfaces",
      pluralDisplayName: "catalogSurfaces",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCatalogSurface,
    metadata: {
      apiName: "designSystemComponents",
      displayName: "designSystemComponents",
      pluralDisplayName: "designSystemComponents",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGenerationPipelineProducesSurface = defineLink({
  apiName: "generationPipelineProducesSurface",
  one: {
    object: objGenerationPipeline,
    metadata: {
      apiName: "catalogSurfaces",
      displayName: "catalogSurfaces",
      pluralDisplayName: "catalogSurfaces",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCatalogSurface,
    metadata: {
      apiName: "generationPipelines",
      displayName: "generationPipelines",
      pluralDisplayName: "generationPipelines",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVerificationHarnessValidatesSurface = defineLink({
  apiName: "verificationHarnessValidatesSurface",
  one: {
    object: objVerificationHarness,
    metadata: {
      apiName: "catalogSurfaces",
      displayName: "catalogSurfaces",
      pluralDisplayName: "catalogSurfaces",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCatalogSurface,
    metadata: {
      apiName: "verificationHarnesses",
      displayName: "verificationHarnesses",
      pluralDisplayName: "verificationHarnesses",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegistryEntryReferencesComponent = defineLink({
  apiName: "registryEntryReferencesComponent",
  one: {
    object: objRegistryEntry,
    metadata: {
      apiName: "designSystemComponents",
      displayName: "designSystemComponents",
      pluralDisplayName: "designSystemComponents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDesignSystemComponent,
    metadata: {
      apiName: "registryEntries",
      displayName: "registryEntries",
      pluralDisplayName: "registryEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "fleetCatalogGovernanceToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "fleetCatalogGovernanceGovernedRecords",
      displayName: "fleetCatalogGovernanceGovernedRecords",
      pluralDisplayName: "fleetCatalogGovernanceGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegistryEntry,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "fleetCatalogGovernanceToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "fleetCatalogGovernanceDomainItems",
      displayName: "fleetCatalogGovernanceDomainItems",
      pluralDisplayName: "fleetCatalogGovernanceDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegistryEntry,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionDeprecateRegistryEntry = defineCreateObjectAction({
  objectType: objRegistryEntry,
  apiName: "deprecate-registry-entry",
  displayName: "Deprecate Registry Entry",
  description: "Marks a registry entry as no longer published, removing it from the catalog surface while preserving historical references.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entryName: reqStr(),
    catalogSurface: reqStr(),
    registryVersion: reqStr(),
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
  description: "Promotes a design-system component for inclusion in catalog surfaces, incrementing its usage tracking.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    componentName: reqStr(),
    componentCategory: reqStr(),
    isPromoted: reqBool(),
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
  description: "Triggers a full regeneration of the catalog surface from the current registry state via the nbb pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    surfaceUrl: reqStr(),
    surfaceTitle: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterGovernedActor = defineCreateObjectAction({
  objectType: objGovernedActorBusiness,
  apiName: "register-governed-actor",
  displayName: "Register Governed Actor",
  description: "Registers a new governed-actor business in the fleet with execution mode and egress posture configuration.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorName: reqStr(),
    registeredAt: reqTs(),
    statusLabel: reqStr(),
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
  description: "Executes the headless verification harness to validate catalog consistency against the registry source of truth.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    harnessName: reqStr(),
    checkCount: reqInt(),
    failureCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
