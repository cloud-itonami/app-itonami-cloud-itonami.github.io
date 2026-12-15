import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace regenerateCatalogSurface {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    designSystemVersion: {
      displayName: 'DesignSystemVersion';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    generatedAt: {
      displayName: 'GeneratedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    harnessId: {
      displayName: 'HarnessId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isDriftFree: {
      displayName: 'IsDriftFree';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    pipelineId: {
      displayName: 'PipelineId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceRegistryHash: {
      displayName: 'SourceRegistryHash';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    surfaceId: {
      displayName: 'SurfaceId';
      multiplicity: false;
      nullable: false;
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
   * Triggers a full regeneration of the static catalog HTML from current registry data.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly designSystemVersion?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generatedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly harnessId?: ActionParam.PrimitiveType<'string'> | null;

    readonly isDriftFree: ActionParam.PrimitiveType<'boolean'>;

    readonly pipelineId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceRegistryHash: ActionParam.PrimitiveType<'string'>;

    readonly surfaceId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers a full regeneration of the static catalog HTML from current registry data.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: regenerateCatalogSurface.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<regenerateCatalogSurface.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers a full regeneration of the static catalog HTML from current registry data.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [designSystemVersion]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} generatedAt
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [harnessId]
 * @param {ActionParam.PrimitiveType<"boolean">} isDriftFree
 * @param {ActionParam.PrimitiveType<"string">} [pipelineId]
 * @param {ActionParam.PrimitiveType<"string">} sourceRegistryHash
 * @param {ActionParam.PrimitiveType<"string">} surfaceId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface regenerateCatalogSurface extends ActionDefinition<regenerateCatalogSurface.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'regenerateCatalogSurface';
    description: 'Triggers a full regeneration of the static catalog HTML from current registry data.';
    displayName: 'Regenerate Catalog Surface';
    modifiedEntities: {
      CatalogSurface: {
        created: true;
        modified: false;
      };
    };
    parameters: regenerateCatalogSurface.ParamsDefinition;
    rid: 'ri.action.regenerate-catalog-surface';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'regenerate-catalog-surface';

    signatures: regenerateCatalogSurface.Signatures;
  };
  apiName: 'regenerateCatalogSurface';
  type: 'action';
  unsanitizedApiName: 'regenerate-catalog-surface';
  osdkMetadata: typeof $osdkMetadata;
}

export const regenerateCatalogSurface: regenerateCatalogSurface = {
  apiName: 'regenerateCatalogSurface',
  type: 'action',
  unsanitizedApiName: 'regenerate-catalog-surface',
  osdkMetadata: $osdkMetadata,
};
