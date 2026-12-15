import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace advanceFabricationPhase {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completedAt: {
      displayName: 'CompletedAt';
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
    isBlocked: {
      displayName: 'IsBlocked';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    phaseName: {
      displayName: 'PhaseName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    phaseOrder: {
      displayName: 'PhaseOrder';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: false;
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
  };

  /**
   * Transitions the fabrication phase state machine forward, checking prerequisites and unblocking downstream phases.
   */
  export interface Params {
    readonly completedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isBlocked?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly phaseName: ActionParam.PrimitiveType<'string'>;

    readonly phaseOrder: ActionParam.PrimitiveType<'integer'>;

    readonly startedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transitions the fabrication phase state machine forward, checking prerequisites and unblocking downstream phases.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: advanceFabricationPhase.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<advanceFabricationPhase.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transitions the fabrication phase state machine forward, checking prerequisites and unblocking downstream phases.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [completedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isBlocked]
 * @param {ActionParam.PrimitiveType<"string">} phaseName
 * @param {ActionParam.PrimitiveType<"integer">} phaseOrder
 * @param {ActionParam.PrimitiveType<"timestamp">} startedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface advanceFabricationPhase extends ActionDefinition<advanceFabricationPhase.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advanceFabricationPhase';
    description: 'Transitions the fabrication phase state machine forward, checking prerequisites and unblocking downstream phases.';
    displayName: 'Advance Fabrication Phase';
    modifiedEntities: {
      FabricationPhase: {
        created: true;
        modified: false;
      };
    };
    parameters: advanceFabricationPhase.ParamsDefinition;
    rid: 'ri.action.advance-fabrication-phase';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'advance-fabrication-phase';

    signatures: advanceFabricationPhase.Signatures;
  };
  apiName: 'advanceFabricationPhase';
  type: 'action';
  unsanitizedApiName: 'advance-fabrication-phase';
  osdkMetadata: typeof $osdkMetadata;
}

export const advanceFabricationPhase: advanceFabricationPhase = {
  apiName: 'advanceFabricationPhase',
  type: 'action',
  unsanitizedApiName: 'advance-fabrication-phase',
  osdkMetadata: $osdkMetadata,
};
