import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executeActivationTest {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    allServicesLive: {
      displayName: 'AllServicesLive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    defectCount: {
      displayName: 'DefectCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    installationId: {
      displayName: 'InstallationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    testedAt: {
      displayName: 'TestedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    testResult: {
      displayName: 'TestResult';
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
   * Runs the final activation test to verify all utility services are live and operational.
   */
  export interface Params {
    readonly allServicesLive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly defectCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly installationId: ActionParam.PrimitiveType<'string'>;

    readonly testedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly testResult: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs the final activation test to verify all utility services are live and operational.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executeActivationTest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executeActivationTest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs the final activation test to verify all utility services are live and operational.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [allServicesLive]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [defectCount]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} installationId
 * @param {ActionParam.PrimitiveType<"timestamp">} testedAt
 * @param {ActionParam.PrimitiveType<"string">} testResult
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface executeActivationTest extends ActionDefinition<executeActivationTest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeActivationTest';
    description: 'Runs the final activation test to verify all utility services are live and operational.';
    displayName: 'Execute Activation Test';
    modifiedEntities: {
      ActivationTest: {
        created: true;
        modified: false;
      };
    };
    parameters: executeActivationTest.ParamsDefinition;
    rid: 'ri.action.execute-activation-test';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'execute-activation-test';

    signatures: executeActivationTest.Signatures;
  };
  apiName: 'executeActivationTest';
  type: 'action';
  unsanitizedApiName: 'execute-activation-test';
  osdkMetadata: typeof $osdkMetadata;
}

export const executeActivationTest: executeActivationTest = {
  apiName: 'executeActivationTest',
  type: 'action',
  unsanitizedApiName: 'execute-activation-test',
  osdkMetadata: $osdkMetadata,
};
