import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveBatchQuality {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchCompletedAt: {
      displayName: 'BatchCompletedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    batchIdentifier: {
      displayName: 'BatchIdentifier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    batchStartedAt: {
      displayName: 'BatchStartedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isQualityApproved: {
      displayName: 'IsQualityApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    outputQualityScore: {
      displayName: 'OutputQualityScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    yieldPercentage: {
      displayName: 'YieldPercentage';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Mark a production batch as quality-approved after reviewing output quality score and yield percentage.
   */
  export interface Params {
    readonly batchCompletedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly batchIdentifier: ActionParam.PrimitiveType<'string'>;

    readonly batchStartedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isQualityApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly outputQualityScore: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly yieldPercentage: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a production batch as quality-approved after reviewing output quality score and yield percentage.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveBatchQuality.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveBatchQuality.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a production batch as quality-approved after reviewing output quality score and yield percentage.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [batchCompletedAt]
 * @param {ActionParam.PrimitiveType<"string">} batchIdentifier
 * @param {ActionParam.PrimitiveType<"timestamp">} [batchStartedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isQualityApproved]
 * @param {ActionParam.PrimitiveType<"double">} outputQualityScore
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} yieldPercentage
 */
export interface approveBatchQuality extends ActionDefinition<approveBatchQuality.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveBatchQuality';
    description: 'Mark a production batch as quality-approved after reviewing output quality score and yield percentage.';
    displayName: 'Approve Batch Quality';
    modifiedEntities: {
      ProductionBatch: {
        created: true;
        modified: false;
      };
    };
    parameters: approveBatchQuality.ParamsDefinition;
    rid: 'ri.action.approve-batch-quality';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-batch-quality';

    signatures: approveBatchQuality.Signatures;
  };
  apiName: 'approveBatchQuality';
  type: 'action';
  unsanitizedApiName: 'approve-batch-quality';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveBatchQuality: approveBatchQuality = {
  apiName: 'approveBatchQuality',
  type: 'action',
  unsanitizedApiName: 'approve-batch-quality',
  osdkMetadata: $osdkMetadata,
};
