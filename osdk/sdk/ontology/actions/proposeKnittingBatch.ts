import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace proposeKnittingBatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actualQuantity: {
      displayName: 'ActualQuantity';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    batchId: {
      displayName: 'BatchId';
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
    entryId: {
      displayName: 'EntryId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    garmentType: {
      displayName: 'GarmentType';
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
    machineId: {
      displayName: 'MachineId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    machineLineId: {
      displayName: 'MachineLineId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    plannedQuantity: {
      displayName: 'PlannedQuantity';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    yarnComposition: {
      displayName: 'YarnComposition';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Advisor LLM drafts a new knitting production batch proposal with output-quality parameters for governor review.
   */
  export interface Params {
    readonly actualQuantity?: ActionParam.PrimitiveType<'integer'> | null;

    readonly batchId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly garmentType: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly machineId?: ActionParam.PrimitiveType<'string'> | null;

    readonly machineLineId: ActionParam.PrimitiveType<'string'>;

    readonly plannedQuantity?: ActionParam.PrimitiveType<'integer'> | null;

    readonly startedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly yarnComposition: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Advisor LLM drafts a new knitting production batch proposal with output-quality parameters for governor review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: proposeKnittingBatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<proposeKnittingBatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Advisor LLM drafts a new knitting production batch proposal with output-quality parameters for governor review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [actualQuantity]
 * @param {ActionParam.PrimitiveType<"string">} batchId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entryId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} garmentType
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [machineId]
 * @param {ActionParam.PrimitiveType<"string">} machineLineId
 * @param {ActionParam.PrimitiveType<"integer">} [plannedQuantity]
 * @param {ActionParam.PrimitiveType<"timestamp">} [startedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} yarnComposition
 */
export interface proposeKnittingBatch extends ActionDefinition<proposeKnittingBatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'proposeKnittingBatch';
    description: 'Advisor LLM drafts a new knitting production batch proposal with output-quality parameters for governor review.';
    displayName: 'Propose Knitting Batch';
    modifiedEntities: {
      KnitwearBatch: {
        created: true;
        modified: false;
      };
    };
    parameters: proposeKnittingBatch.ParamsDefinition;
    rid: 'ri.action.propose-knitting-batch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'propose-knitting-batch';

    signatures: proposeKnittingBatch.Signatures;
  };
  apiName: 'proposeKnittingBatch';
  type: 'action';
  unsanitizedApiName: 'propose-knitting-batch';
  osdkMetadata: typeof $osdkMetadata;
}

export const proposeKnittingBatch: proposeKnittingBatch = {
  apiName: 'proposeKnittingBatch',
  type: 'action',
  unsanitizedApiName: 'propose-knitting-batch',
  osdkMetadata: $osdkMetadata,
};
