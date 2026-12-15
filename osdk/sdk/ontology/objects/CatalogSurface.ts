import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { GovernedActorBusiness } from './GovernedActorBusiness.js';
import type { GenerationPipeline } from './GenerationPipeline.js';
import type { VerificationHarness } from './VerificationHarness.js';
import type { DesignSystemComponent } from './DesignSystemComponent.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace CatalogSurface {
  export type PropertyKeys =
    | 'createdAt'
    | 'designSystemVersion'
    | 'egressPermitted'
    | 'executionMode'
    | 'generatedAt'
    | 'governanceStatus'
    | 'harnessId'
    | 'isDriftFree'
    | 'pipelineId'
    | 'sourceRegistryHash'
    | 'surfaceId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly harnessRecord: $SingleLinkAccessor<VerificationHarness>;
    readonly pipelineRecord: $SingleLinkAccessor<GenerationPipeline>;
    readonly renderedBusinesses: GovernedActorBusiness.ObjectSet;
    readonly usedComponents: DesignSystemComponent.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DesignSystemVersion'
     */
    readonly designSystemVersion: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GeneratedAt'
     */
    readonly generatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HarnessId'
     */
    readonly harnessId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsDriftFree'
     */
    readonly isDriftFree: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PipelineId'
     */
    readonly pipelineId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceRegistryHash'
     */
    readonly sourceRegistryHash: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SurfaceId'
     */
    readonly surfaceId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CatalogSurface, CatalogSurface.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CatalogSurface.Props = keyof CatalogSurface.Props,
  > = $Osdk.Instance<CatalogSurface, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CatalogSurface.Props = keyof CatalogSurface.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CatalogSurface extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CatalogSurface';
  primaryKeyApiName: 'surfaceId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CatalogSurface.ObjectSet;
    props: CatalogSurface.Props;
    linksType: CatalogSurface.Links;
    strictProps: CatalogSurface.StrictProps;
    requiredProps: 'surfaceId';
    apiName: 'CatalogSurface';
    description: 'The generated static HTML page that renders the fleet catalog from registry data.';
    displayName: 'Catalog Surface';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      harnessRecord: $ObjectMetadata.Link<VerificationHarness, false>;
      pipelineRecord: $ObjectMetadata.Link<GenerationPipeline, false>;
      renderedBusinesses: $ObjectMetadata.Link<GovernedActorBusiness, true>;
      usedComponents: $ObjectMetadata.Link<DesignSystemComponent, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'surfaceId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DesignSystemVersion'
       */
      designSystemVersion: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GeneratedAt'
       */
      generatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HarnessId'
       */
      harnessId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsDriftFree'
       */
      isDriftFree: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PipelineId'
       */
      pipelineId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceRegistryHash'
       */
      sourceRegistryHash: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SurfaceId'
       */
      surfaceId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.CatalogSurface';
    status: 'ACTIVE';
    titleProperty: 'surfaceId';
    type: 'object';
    visibility: undefined;
  };
}

export const CatalogSurface = {
  type: 'object',
  apiName: 'CatalogSurface',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'surfaceId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CatalogSurface',
  },
} satisfies CatalogSurface & { internalDoNotUseMetadata: { rid: string } } as CatalogSurface;
