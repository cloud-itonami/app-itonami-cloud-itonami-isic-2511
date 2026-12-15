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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-2511 under ADR-2608130100 and ADR-0093.",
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

export const objAssemblyIntake = defineObject({
  apiName: "AssemblyIntake",
  displayName: "Assembly Intake Record",
  pluralDisplayName: "Assembly Intake Records",
  description: "A structural-steel assembly order received by the fabrication shop, including drawing references, material grades, and jurisdictional requirements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    drawingReference: str(),
    materialGrade: str(),
    jurisdictionCode: str(),
    intakeTimestamp: ts(),
    isRobotEligible: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWeldProcedureQualification = defineObject({
  apiName: "WeldProcedureQualification",
  displayName: "Welding Procedure Qualification",
  pluralDisplayName: "Welding Procedure Qualifications",
  description: "A qualified welding procedure specification (WPS/PQR) validated against jurisdictional rules for a specific material and process.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    procedureId: str(),
    weldingProcess: str(),
    qualificationTimestamp: ts(),
    expiryDate: ts(),
    isCurrentlyValid: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNdeScreeningResult = defineObject({
  apiName: "NdeScreeningResult",
  displayName: "NDE Screening Result",
  pluralDisplayName: "NDE Screening Results",
  description: "A non-destructive examination screening outcome for a fabricated assembly, recording defect findings and pass/fail disposition.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    inspectionMethod: str(),
    defectCount: int(),
    maxDefectSeverity: dbl(),
    screeningTimestamp: ts(),
    isPassed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRobotAssemblyDispatch = defineObject({
  apiName: "RobotAssemblyDispatch",
  displayName: "Robot Assembly Dispatch",
  pluralDisplayName: "Robot Assembly Dispatchs",
  description: "A dispatch record assigning a robotic welding cell to a qualified assembly, tracking robot identity, program version, and execution status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    robotCellId: str(),
    weldProgramVersion: str(),
    dispatchTimestamp: ts(),
    estimatedDurationMinutes: int(),
    isCompleted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFabricationCertificate = defineObject({
  apiName: "FabricationCertificate",
  displayName: "Fabrication Certificate",
  pluralDisplayName: "Fabrication Certificates",
  description: "A final fabrication certificate issued upon successful completion of all fabrication stages, attesting to code compliance and quality.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    certificateNumber: str(),
    issuanceTimestamp: ts(),
    totalWeldCount: int(),
    complianceScore: dbl(),
    isFinalized: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFabricationPhase = defineObject({
  apiName: "FabricationPhase",
  displayName: "Fabrication Phase",
  pluralDisplayName: "Fabrication Phases",
  description: "A discrete phase in the structural-steel fabrication workflow (intake, qualification, NDE, robot dispatch, certificate), tracked through the governor state machine.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    phaseOrder: int(),
    startedAt: ts(),
    completedAt: ts(),
    isBlocked: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAssemblyHasIntake = defineLink({
  apiName: "assemblyHasIntake",
  one: {
    object: objFabricationPhase,
    metadata: {
      apiName: "intakeRecords",
      displayName: "intakeRecords",
      pluralDisplayName: "intakeRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAssemblyIntake,
    metadata: {
      apiName: "phase",
      displayName: "phase",
      pluralDisplayName: "phase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIntakeRequiresQualification = defineLink({
  apiName: "intakeRequiresQualification",
  one: {
    object: objAssemblyIntake,
    metadata: {
      apiName: "requiredQualifications",
      displayName: "requiredQualifications",
      pluralDisplayName: "requiredQualifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWeldProcedureQualification,
    metadata: {
      apiName: "intake",
      displayName: "intake",
      pluralDisplayName: "intake",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIntakeDispatchedToRobot = defineLink({
  apiName: "intakeDispatchedToRobot",
  one: {
    object: objAssemblyIntake,
    metadata: {
      apiName: "robotDispatches",
      displayName: "robotDispatches",
      pluralDisplayName: "robotDispatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRobotAssemblyDispatch,
    metadata: {
      apiName: "intake",
      displayName: "intake",
      pluralDisplayName: "intake",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIntakeScreenedByNde = defineLink({
  apiName: "intakeScreenedByNde",
  one: {
    object: objAssemblyIntake,
    metadata: {
      apiName: "screeningResults",
      displayName: "screeningResults",
      pluralDisplayName: "screeningResults",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNdeScreeningResult,
    metadata: {
      apiName: "intake",
      displayName: "intake",
      pluralDisplayName: "intake",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIntakeCertifiedBy = defineLink({
  apiName: "intakeCertifiedBy",
  one: {
    object: objAssemblyIntake,
    metadata: {
      apiName: "certificates",
      displayName: "certificates",
      pluralDisplayName: "certificates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFabricationCertificate,
    metadata: {
      apiName: "intake",
      displayName: "intake",
      pluralDisplayName: "intake",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterAssemblyIntake = defineCreateObjectAction({
  objectType: objAssemblyIntake,
  apiName: "register-assembly-intake",
  displayName: "Register Assembly Intake",
  description: "Creates a new assembly intake record from a received fabrication order, validating drawing references and jurisdiction codes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    drawingReference: reqStr(),
    materialGrade: reqStr(),
    jurisdictionCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionQualifyWeldProcedure = defineCreateObjectAction({
  objectType: objWeldProcedureQualification,
  apiName: "qualify-weld-procedure",
  displayName: "Qualify Weld Procedure",
  description: "Records a new welding procedure qualification against jurisdictional rules, computing expiry and validity status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    procedureId: reqStr(),
    weldingProcess: reqStr(),
    qualificationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScreenNdeResult = defineCreateObjectAction({
  objectType: objNdeScreeningResult,
  apiName: "screen-nde-result",
  displayName: "Screen NDE Result",
  description: "Logs a non-destructive examination screening outcome, evaluating defect severity against acceptance criteria.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    inspectionMethod: reqStr(),
    defectCount: reqInt(),
    maxDefectSeverity: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchRobotAssembly = defineCreateObjectAction({
  objectType: objRobotAssemblyDispatch,
  apiName: "dispatch-robot-assembly",
  displayName: "Dispatch Robot Assembly",
  description: "Assigns a robotic welding cell to a qualified assembly, verifying procedure validity and cell availability.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    robotCellId: reqStr(),
    weldProgramVersion: reqStr(),
    dispatchTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueFabricationCertificate = defineCreateObjectAction({
  objectType: objFabricationCertificate,
  apiName: "issue-fabrication-certificate",
  displayName: "Issue Fabrication Certificate",
  description: "Finalizes and issues a fabrication certificate after all phases pass, computing the aggregate compliance score.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    certificateNumber: reqStr(),
    issuanceTimestamp: reqTs(),
    totalWeldCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceFabricationPhase = defineCreateObjectAction({
  objectType: objFabricationPhase,
  apiName: "advance-fabrication-phase",
  displayName: "Advance Fabrication Phase",
  description: "Transitions the fabrication phase state machine forward, checking prerequisites and unblocking downstream phases.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    phaseOrder: reqInt(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
