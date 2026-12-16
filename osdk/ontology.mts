import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objServiceRequest = defineObject({
  apiName: "ServiceRequest",
  displayName: "Service Request",
  pluralDisplayName: "Service Requests",
  description: "A request to a utility provider for connection of water, gas, electric, or telecom service at a site.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    serviceType: str(),
    siteLatitude: dbl(),
    siteLongitude: dbl(),
    mepSignoffId: str(),
    submittedAt: ts(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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
    approvalStatus: str(),
    grantedAt: ts(),
    approvalConditions: str(),
    isValid: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMeterInstallation = defineObject({
  apiName: "MeterInstallation",
  displayName: "Meter Installation",
  pluralDisplayName: "Meter Installations",
  description: "A record confirming installation and calibration of a utility meter.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    meterType: str(),
    serialNumber: str(),
    calibrationDate: ts(),
    isCalibrated: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objActivationTest = defineObject({
  apiName: "ActivationTest",
  displayName: "Activation Test",
  pluralDisplayName: "Activation Tests",
  description: "A test record verifying that utility services are live and functional after meter installation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    testResult: str(),
    testedAt: ts(),
    flowRate: dbl(),
    isPassed: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objUtilityActivationRecord = defineObject({
  apiName: "UtilityActivationRecord",
  displayName: "Utility Activation Record",
  pluralDisplayName: "Utility Activation Records",
  description: "The final record confirming all utility services are live and meters installed for a site.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    activationDate: ts(),
    allServicesLive: bool(),
    statusLabel: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objUtilityProvider = defineObject({
  apiName: "UtilityProvider",
  displayName: "Utility Provider",
  pluralDisplayName: "Utility Providers",
  description: "A registered utility company or service provider that can approve and execute connections.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    providerName: str(),
    serviceCategory: str(),
    licenseNumber: str(),
    isRegistered: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkServiceRequestHasApproval = defineLink({
  apiName: "serviceRequestHasApproval",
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
      apiName: "serviceRequest",
      displayName: "serviceRequest",
      pluralDisplayName: "serviceRequest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkApprovalEnablesMeterInstall = defineLink({
  apiName: "approvalEnablesMeterInstall",
  one: {
    object: objProviderApproval,
    metadata: {
      apiName: "meterInstallations",
      displayName: "meterInstallations",
      pluralDisplayName: "meterInstallations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMeterInstallation,
    metadata: {
      apiName: "approval",
      displayName: "approval",
      pluralDisplayName: "approval",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMeterInstallRequiresTest = defineLink({
  apiName: "meterInstallRequiresTest",
  one: {
    object: objMeterInstallation,
    metadata: {
      apiName: "activationTests",
      displayName: "activationTests",
      pluralDisplayName: "activationTests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActivationTest,
    metadata: {
      apiName: "meterInstallation",
      displayName: "meterInstallation",
      pluralDisplayName: "meterInstallation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActivationTestCompletesRecord = defineLink({
  apiName: "activationTestCompletesRecord",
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
      apiName: "activationTest",
      displayName: "activationTest",
      pluralDisplayName: "activationTest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProviderGrantsApproval = defineLink({
  apiName: "providerGrantsApproval",
  one: {
    object: objUtilityProvider,
    metadata: {
      apiName: "approvalsGranted",
      displayName: "approvalsGranted",
      pluralDisplayName: "approvalsGranted",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProviderApproval,
    metadata: {
      apiName: "provider",
      displayName: "provider",
      pluralDisplayName: "provider",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "infraUtilityConnectToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "infraUtilityConnectGovernedRecords",
      displayName: "infraUtilityConnectGovernedRecords",
      pluralDisplayName: "infraUtilityConnectGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServiceRequest,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "infraUtilityConnectToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "infraUtilityConnectDomainItems",
      displayName: "infraUtilityConnectDomainItems",
      pluralDisplayName: "infraUtilityConnectDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServiceRequest,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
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
    siteLatitude: reqDbl(),
    siteLongitude: reqDbl(),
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
  description: "Records a utility provider's approval for a service request to proceed with connection.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    approvalStatus: reqStr(),
    grantedAt: reqTs(),
    approvalConditions: reqStr(),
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
  description: "Logs the installation and calibration of a utility meter following provider approval.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    meterType: reqStr(),
    serialNumber: reqStr(),
    calibrationDate: reqTs(),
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
  description: "Performs a functional test on installed meters to verify service availability.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    testResult: reqStr(),
    testedAt: reqTs(),
    flowRate: reqDbl(),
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
  description: "Creates the final activation record confirming all utility services are live.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    activationDate: reqTs(),
    allServicesLive: reqBool(),
    statusLabel: reqStr(),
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
  description: "Registers a new utility provider in the coordination system with licensing details.",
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
