import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CatalogSurface } from './CatalogSurface.js';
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

export namespace DesignSystemComponent {
  export type PropertyKeys =
    | 'componentId'
    | 'componentName'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isUsedInCatalog'
    | 'lastUpdated'
    | 'libraryVersion'
    | 'surfaceId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly surfaceRecord: $SingleLinkAccessor<CatalogSurface>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ComponentId'
     */
    readonly componentId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ComponentName'
     */
    readonly componentName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsUsedInCatalog'
     */
    readonly isUsedInCatalog: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastUpdated'
     */
    readonly lastUpdated: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LibraryVersion'
     */
    readonly libraryVersion: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SurfaceId'
     */
    readonly surfaceId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<DesignSystemComponent, DesignSystemComponent.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DesignSystemComponent.Props = keyof DesignSystemComponent.Props,
  > = $Osdk.Instance<DesignSystemComponent, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DesignSystemComponent.Props = keyof DesignSystemComponent.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DesignSystemComponent extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DesignSystemComponent';
  primaryKeyApiName: 'componentId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DesignSystemComponent.ObjectSet;
    props: DesignSystemComponent.Props;
    linksType: DesignSystemComponent.Links;
    strictProps: DesignSystemComponent.StrictProps;
    requiredProps: 'componentId';
    apiName: 'DesignSystemComponent';
    description: 'A reusable UI component from the DADS (Digital Agency Design System) library.';
    displayName: 'Design System Component';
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
      surfaceRecord: $ObjectMetadata.Link<CatalogSurface, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'componentId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ComponentId'
       */
      componentId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ComponentName'
       */
      componentName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsUsedInCatalog'
       */
      isUsedInCatalog: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastUpdated'
       */
      lastUpdated: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LibraryVersion'
       */
      libraryVersion: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SurfaceId'
       */
      surfaceId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.DesignSystemComponent';
    status: 'ACTIVE';
    titleProperty: 'componentId';
    type: 'object';
    visibility: undefined;
  };
}

export const DesignSystemComponent = {
  type: 'object',
  apiName: 'DesignSystemComponent',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'componentId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DesignSystemComponent',
  },
} satisfies DesignSystemComponent & { internalDoNotUseMetadata: { rid: string } } as DesignSystemComponent;
