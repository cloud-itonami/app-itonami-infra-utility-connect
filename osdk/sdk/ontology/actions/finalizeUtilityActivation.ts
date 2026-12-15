import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace finalizeUtilityActivation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activationTimestamp: {
      displayName: 'ActivationTimestamp';
      multiplicity: false;
      nullable: false;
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
    isFullyActivated: {
      displayName: 'IsFullyActivated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    metersInstalled: {
      displayName: 'MetersInstalled';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    servicesConnected: {
      displayName: 'ServicesConnected';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    siteId: {
      displayName: 'SiteId';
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
   * Produces the final utility activation record confirming all services are connected and meters installed.
   */
  export interface Params {
    readonly activationTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFullyActivated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly metersInstalled: ActionParam.PrimitiveType<'integer'>;

    readonly servicesConnected: ActionParam.PrimitiveType<'integer'>;

    readonly siteId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Produces the final utility activation record confirming all services are connected and meters installed.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: finalizeUtilityActivation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<finalizeUtilityActivation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Produces the final utility activation record confirming all services are connected and meters installed.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} activationTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFullyActivated]
 * @param {ActionParam.PrimitiveType<"integer">} metersInstalled
 * @param {ActionParam.PrimitiveType<"integer">} servicesConnected
 * @param {ActionParam.PrimitiveType<"string">} [siteId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface finalizeUtilityActivation extends ActionDefinition<finalizeUtilityActivation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'finalizeUtilityActivation';
    description: 'Produces the final utility activation record confirming all services are connected and meters installed.';
    displayName: 'Finalize Utility Activation';
    modifiedEntities: {
      UtilityActivationRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: finalizeUtilityActivation.ParamsDefinition;
    rid: 'ri.action.finalize-utility-activation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'finalize-utility-activation';

    signatures: finalizeUtilityActivation.Signatures;
  };
  apiName: 'finalizeUtilityActivation';
  type: 'action';
  unsanitizedApiName: 'finalize-utility-activation';
  osdkMetadata: typeof $osdkMetadata;
}

export const finalizeUtilityActivation: finalizeUtilityActivation = {
  apiName: 'finalizeUtilityActivation',
  type: 'action',
  unsanitizedApiName: 'finalize-utility-activation',
  osdkMetadata: $osdkMetadata,
};
