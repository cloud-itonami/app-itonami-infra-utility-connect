import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-infra-utility-connect under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objServiceRequest = defineObject({
  apiName: "ServiceRequest",
  displayName: "Service Request",
  pluralDisplayName: "Service Requests",
  description: "A request submitted to a utility provider for connection of water, gas, electric, or telecom services at a site.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    serviceType: str(),
    siteCoordinates: str(),
    mepSignoffId: str(),
    submittedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProviderApproval = defineObject({
  apiName: "ProviderApproval",
  displayName: "Provider Approval",
  pluralDisplayName: "Provider Approvals",
  description: "An approval record granted by a utility company permitting connection to proceed.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    serviceRequestId: str(),
    providerName: str(),
    approvalTimestamp: ts(),
    isApproved: bool(),
    conditions: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMeterInstallation = defineObject({
  apiName: "MeterInstallation",
  displayName: "Meter Installation",
  pluralDisplayName: "Meter Installations",
  description: "A record confirming installation and calibration of a utility meter at the site.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    approvalId: str(),
    meterType: str(),
    serialNumber: str(),
    calibrationDate: ts(),
    isCalibrated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objActivationTest = defineObject({
  apiName: "ActivationTest",
  displayName: "Activation Test",
  pluralDisplayName: "Activation Tests",
  description: "A test record verifying that all utility services are live and operational at the site.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    installationId: str(),
    testResult: str(),
    testedAt: ts(),
    allServicesLive: bool(),
    defectCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objUtilityActivationRecord = defineObject({
  apiName: "UtilityActivationRecord",
  displayName: "Utility Activation Record",
  pluralDisplayName: "Utility Activation Records",
  description: "The final output artifact confirming all utility services are live, meters installed, and tests passed.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    activationTimestamp: ts(),
    servicesConnected: int(),
    metersInstalled: int(),
    isFullyActivated: bool(),
    siteId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objUtilityProvider = defineObject({
  apiName: "UtilityProvider",
  displayName: "Utility Provider",
  pluralDisplayName: "Utility Providers",
  description: "An external utility company (water department, gas company, electric company, ISP) that provides connection services.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    providerName: str(),
    serviceCategory: str(),
    licenseNumber: str(),
    isActive: bool(),
    responseTimeHours: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkServiceRequestToProviderApproval = defineLink({
  apiName: "serviceRequestToProviderApproval",
  one: {
    object: objServiceRequest,
    metadata: {
      apiName: "approvals",
      displayName: "approvals",
      pluralDisplayName: "approvals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProviderApproval,
    metadata: {
      apiName: "originatingRequest",
      displayName: "originatingRequest",
      pluralDisplayName: "originatingRequest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProviderApprovalToMeterInstallation = defineLink({
  apiName: "providerApprovalToMeterInstallation",
  one: {
    object: objProviderApproval,
    metadata: {
      apiName: "installations",
      displayName: "installations",
      pluralDisplayName: "installations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMeterInstallation,
    metadata: {
      apiName: "authorizingApproval",
      displayName: "authorizingApproval",
      pluralDisplayName: "authorizingApproval",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMeterInstallationToActivationTest = defineLink({
  apiName: "meterInstallationToActivationTest",
  one: {
    object: objMeterInstallation,
    metadata: {
      apiName: "tests",
      displayName: "tests",
      pluralDisplayName: "tests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActivationTest,
    metadata: {
      apiName: "verifiedInstallation",
      displayName: "verifiedInstallation",
      pluralDisplayName: "verifiedInstallation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActivationTestToUtilityActivationRecord = defineLink({
  apiName: "activationTestToUtilityActivationRecord",
  one: {
    object: objActivationTest,
    metadata: {
      apiName: "activationRecords",
      displayName: "activationRecords",
      pluralDisplayName: "activationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objUtilityActivationRecord,
    metadata: {
      apiName: "sourceTest",
      displayName: "sourceTest",
      pluralDisplayName: "sourceTest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkUtilityProviderToServiceRequest = defineLink({
  apiName: "utilityProviderToServiceRequest",
  one: {
    object: objUtilityProvider,
    metadata: {
      apiName: "receivedRequests",
      displayName: "receivedRequests",
      pluralDisplayName: "receivedRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServiceRequest,
    metadata: {
      apiName: "assignedProvider",
      displayName: "assignedProvider",
      pluralDisplayName: "assignedProvider",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitServiceRequest = defineCreateObjectAction({
  objectType: objServiceRequest,
  apiName: "submit-service-request",
  displayName: "Submit Service Request",
  description: "Creates a new service request for a utility connection based on MEP sign-off and site coordinates.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    serviceType: reqStr(),
    siteCoordinates: reqStr(),
    mepSignoffId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGrantProviderApproval = defineCreateObjectAction({
  objectType: objProviderApproval,
  apiName: "grant-provider-approval",
  displayName: "Grant Provider Approval",
  description: "Records a utility provider's approval or denial of a service request.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    serviceRequestId: reqStr(),
    providerName: reqStr(),
    approvalTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordMeterInstallation = defineCreateObjectAction({
  objectType: objMeterInstallation,
  apiName: "record-meter-installation",
  displayName: "Record Meter Installation",
  description: "Logs the installation and calibration of a utility meter at the site.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    approvalId: reqStr(),
    meterType: reqStr(),
    serialNumber: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteActivationTest = defineCreateObjectAction({
  objectType: objActivationTest,
  apiName: "execute-activation-test",
  displayName: "Execute Activation Test",
  description: "Runs the final activation test to verify all utility services are live and operational.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    installationId: reqStr(),
    testResult: reqStr(),
    testedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFinalizeUtilityActivation = defineCreateObjectAction({
  objectType: objUtilityActivationRecord,
  apiName: "finalize-utility-activation",
  displayName: "Finalize Utility Activation",
  description: "Produces the final utility activation record confirming all services are connected and meters installed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    activationTimestamp: reqTs(),
    servicesConnected: reqInt(),
    metersInstalled: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterUtilityProvider = defineCreateObjectAction({
  objectType: objUtilityProvider,
  apiName: "register-utility-provider",
  displayName: "Register Utility Provider",
  description: "Registers a new utility provider entity in the coordination system.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    providerName: reqStr(),
    serviceCategory: reqStr(),
    licenseNumber: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
