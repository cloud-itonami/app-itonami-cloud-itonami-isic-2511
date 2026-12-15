import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace qualifyWeldProcedure {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    expiryDate: {
      displayName: 'ExpiryDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isCurrentlyValid: {
      displayName: 'IsCurrentlyValid';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    procedureId: {
      displayName: 'ProcedureId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    qualificationTimestamp: {
      displayName: 'QualificationTimestamp';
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
    weldingProcess: {
      displayName: 'WeldingProcess';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Records a new welding procedure qualification against jurisdictional rules, computing expiry and validity status.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expiryDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCurrentlyValid?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly procedureId: ActionParam.PrimitiveType<'string'>;

    readonly qualificationTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly weldingProcess: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a new welding procedure qualification against jurisdictional rules, computing expiry and validity status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: qualifyWeldProcedure.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<qualifyWeldProcedure.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a new welding procedure qualification against jurisdictional rules, computing expiry and validity status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [expiryDate]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCurrentlyValid]
 * @param {ActionParam.PrimitiveType<"string">} procedureId
 * @param {ActionParam.PrimitiveType<"timestamp">} qualificationTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} weldingProcess
 */
export interface qualifyWeldProcedure extends ActionDefinition<qualifyWeldProcedure.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'qualifyWeldProcedure';
    description: 'Records a new welding procedure qualification against jurisdictional rules, computing expiry and validity status.';
    displayName: 'Qualify Weld Procedure';
    modifiedEntities: {
      WeldProcedureQualification: {
        created: true;
        modified: false;
      };
    };
    parameters: qualifyWeldProcedure.ParamsDefinition;
    rid: 'ri.action.qualify-weld-procedure';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'qualify-weld-procedure';

    signatures: qualifyWeldProcedure.Signatures;
  };
  apiName: 'qualifyWeldProcedure';
  type: 'action';
  unsanitizedApiName: 'qualify-weld-procedure';
  osdkMetadata: typeof $osdkMetadata;
}

export const qualifyWeldProcedure: qualifyWeldProcedure = {
  apiName: 'qualifyWeldProcedure',
  type: 'action',
  unsanitizedApiName: 'qualify-weld-procedure',
  osdkMetadata: $osdkMetadata,
};
