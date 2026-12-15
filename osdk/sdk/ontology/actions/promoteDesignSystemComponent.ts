import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace promoteDesignSystemComponent {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    componentId: {
      displayName: 'ComponentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    componentName: {
      displayName: 'ComponentName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isUsedInCatalog: {
      displayName: 'IsUsedInCatalog';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastUpdated: {
      displayName: 'LastUpdated';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    libraryVersion: {
      displayName: 'LibraryVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    surfaceId: {
      displayName: 'SurfaceId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Marks a DADS component as approved for use in the catalog surface.
   */
  export interface Params {
    readonly componentId: ActionParam.PrimitiveType<'string'>;

    readonly componentName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isUsedInCatalog: ActionParam.PrimitiveType<'boolean'>;

    readonly lastUpdated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly libraryVersion: ActionParam.PrimitiveType<'string'>;

    readonly surfaceId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a DADS component as approved for use in the catalog surface.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: promoteDesignSystemComponent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<promoteDesignSystemComponent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a DADS component as approved for use in the catalog surface.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} componentId
 * @param {ActionParam.PrimitiveType<"string">} componentName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isUsedInCatalog
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdated]
 * @param {ActionParam.PrimitiveType<"string">} libraryVersion
 * @param {ActionParam.PrimitiveType<"string">} [surfaceId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface promoteDesignSystemComponent extends ActionDefinition<promoteDesignSystemComponent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'promoteDesignSystemComponent';
    description: 'Marks a DADS component as approved for use in the catalog surface.';
    displayName: 'Promote Design System Component';
    modifiedEntities: {
      DesignSystemComponent: {
        created: true;
        modified: false;
      };
    };
    parameters: promoteDesignSystemComponent.ParamsDefinition;
    rid: 'ri.action.promote-design-system-component';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'promote-design-system-component';

    signatures: promoteDesignSystemComponent.Signatures;
  };
  apiName: 'promoteDesignSystemComponent';
  type: 'action';
  unsanitizedApiName: 'promote-design-system-component';
  osdkMetadata: typeof $osdkMetadata;
}

export const promoteDesignSystemComponent: promoteDesignSystemComponent = {
  apiName: 'promoteDesignSystemComponent',
  type: 'action',
  unsanitizedApiName: 'promote-design-system-component',
  osdkMetadata: $osdkMetadata,
};
