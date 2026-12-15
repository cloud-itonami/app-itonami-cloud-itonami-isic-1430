export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-1430" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-143-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.knitwearmanufacturingops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic1430" as const;
export const ONTOLOGY_DISPLAY_NAME = "Knitwear Manufacturing Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC 1430 knitted/crocheted apparel production coordination, covering knitting-line batches, equipment maintenance, quality defects, and shipment tracking with governor-gated proposals." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/knitwear-manufacturing-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "KnitwearBatch": "batchId",
  "KnittingMachine": "machineId",
  "QualityDefect": "defectId",
  "ShipmentOrder": "shipmentId",
  "MaintenanceSchedule": "scheduleId",
  "AuditLedgerEntry": "entryId"
} as const;
export const ACTION_BINDINGS = {
  "propose-knitting-batch": {
    "objectType": "KnitwearBatch",
    "primaryKey": "batchId"
  },
  "schedule-machine-maintenance": {
    "objectType": "MaintenanceSchedule",
    "primaryKey": "scheduleId"
  },
  "flag-quality-defect": {
    "objectType": "QualityDefect",
    "primaryKey": "defectId"
  },
  "dispatch-shipment": {
    "objectType": "ShipmentOrder",
    "primaryKey": "shipmentId"
  },
  "approve-governor-decision": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
