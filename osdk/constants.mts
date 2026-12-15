export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-2511" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-251-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.structuralsteelfabrication" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic2511" as const;
export const ONTOLOGY_DISPLAY_NAME = "Structural Steel Fabrication Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 2511 structural-steel assembly fabrication covering intake, welding-procedure qualification, NDE screening, robot dispatch, and certificate issuance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/structural-steel-fabrication-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AssemblyIntake": "entityId",
  "WeldProcedureQualification": "entityId",
  "NdeScreeningResult": "entityId",
  "RobotAssemblyDispatch": "entityId",
  "FabricationCertificate": "entityId",
  "FabricationPhase": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-assembly-intake": {
    "objectType": "AssemblyIntake",
    "primaryKey": "entityId"
  },
  "qualify-weld-procedure": {
    "objectType": "WeldProcedureQualification",
    "primaryKey": "entityId"
  },
  "screen-nde-result": {
    "objectType": "NdeScreeningResult",
    "primaryKey": "entityId"
  },
  "dispatch-robot-assembly": {
    "objectType": "RobotAssemblyDispatch",
    "primaryKey": "entityId"
  },
  "issue-fabrication-certificate": {
    "objectType": "FabricationCertificate",
    "primaryKey": "entityId"
  },
  "advance-fabrication-phase": {
    "objectType": "FabricationPhase",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
