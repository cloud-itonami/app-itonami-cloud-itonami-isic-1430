import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objKnitwearBatch = defineObject({
  apiName: "KnitwearBatch",
  displayName: "Knitting Production Batch",
  pluralDisplayName: "Knitting Production Batchs",
  description: "A single knitting or linking production batch on a circular- or flat-knitting machine line, producing shaped garment panels or whole garments.",
  primaryKeyPropertyApiName: "batchId",
  titlePropertyApiName: "batchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    batchId: str(),
    machineLineId: str(),
    garmentType: str(),
    yarnComposition: str(),
    plannedQuantity: int(),
    actualQuantity: int(),
    startedAt: ts(),
    machineId: str(),
    entryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKnittingMachine = defineObject({
  apiName: "KnittingMachine",
  displayName: "Knitting Machine Line",
  pluralDisplayName: "Knitting Machine Lines",
  description: "A circular- or flat-knitting machine line used in the manufacturing process, tracked for maintenance and operational status.",
  primaryKeyPropertyApiName: "machineId",
  titlePropertyApiName: "machineId",
  implementsInterfaces: interfaceMapping,
  properties: {
    machineId: str(),
    machineType: str(),
    manufacturer: str(),
    installDate: ts(),
    lastMaintenanceAt: ts(),
    operationalStatus: str(),
    needleCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQualityDefect = defineObject({
  apiName: "QualityDefect",
  displayName: "Quality Defect Record",
  pluralDisplayName: "Quality Defect Records",
  description: "A flagged quality defect or concern identified during knitting or linking operations, subject to governor review.",
  primaryKeyPropertyApiName: "defectId",
  titlePropertyApiName: "defectId",
  implementsInterfaces: interfaceMapping,
  properties: {
    defectId: str(),
    batchId: str(),
    defectType: str(),
    severity: str(),
    detectedAt: ts(),
    reportedBy: str(),
    resolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShipmentOrder = defineObject({
  apiName: "ShipmentOrder",
  displayName: "Outbound Shipment Order",
  pluralDisplayName: "Outbound Shipment Orders",
  description: "An outbound shipment coordination record for finished knitted garments, tracking dispatch and delivery.",
  primaryKeyPropertyApiName: "shipmentId",
  titlePropertyApiName: "shipmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    shipmentId: str(),
    destinationRegion: str(),
    totalGarments: int(),
    dispatchedAt: ts(),
    expectedDeliveryAt: ts(),
    actualDeliveryAt: ts(),
    shippingMethod: str(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaintenanceSchedule = defineObject({
  apiName: "MaintenanceSchedule",
  displayName: "Equipment Maintenance Schedule",
  pluralDisplayName: "Equipment Maintenance Schedules",
  description: "A scheduled maintenance event for a knitting machine line, proposed by the advisor and gated by the governor.",
  primaryKeyPropertyApiName: "scheduleId",
  titlePropertyApiName: "scheduleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    scheduleId: str(),
    machineId: str(),
    scheduledAt: ts(),
    maintenanceType: str(),
    estimatedDurationMinutes: int(),
    governorApproved: bool(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only ledger entry recording a governed action or decision in the knitwear operations pipeline.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    actionType: str(),
    actorId: str(),
    recordedAt: ts(),
    payloadHash: str(),
    linkedEntityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMachineProducesBatch = defineLink({
  apiName: "machineProducesBatch",
  one: {
    object: objKnittingMachine,
    metadata: {
      apiName: "producedBatches",
      displayName: "producedBatches",
      pluralDisplayName: "producedBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKnitwearBatch,
    metadata: {
      apiName: "producingMachine",
      displayName: "producingMachine",
      pluralDisplayName: "producingMachine",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "machineId",
});

export const linkBatchHasDefect = defineLink({
  apiName: "batchHasDefect",
  one: {
    object: objKnitwearBatch,
    metadata: {
      apiName: "defects",
      displayName: "defects",
      pluralDisplayName: "defects",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQualityDefect,
    metadata: {
      apiName: "sourceBatch",
      displayName: "sourceBatch",
      pluralDisplayName: "sourceBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkMachineScheduledForMaintenance = defineLink({
  apiName: "machineScheduledForMaintenance",
  one: {
    object: objKnittingMachine,
    metadata: {
      apiName: "maintenanceSchedules",
      displayName: "maintenanceSchedules",
      pluralDisplayName: "maintenanceSchedules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaintenanceSchedule,
    metadata: {
      apiName: "scheduledMachine",
      displayName: "scheduledMachine",
      pluralDisplayName: "scheduledMachine",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "machineId",
});

export const linkBatchIncludedInShipment = defineLink({
  apiName: "batchIncludedInShipment",
  one: {
    object: objKnitwearBatch,
    metadata: {
      apiName: "shipments",
      displayName: "shipments",
      pluralDisplayName: "shipments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShipmentOrder,
    metadata: {
      apiName: "sourceBatch",
      displayName: "sourceBatch",
      pluralDisplayName: "sourceBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkLedgerRecordsAction = defineLink({
  apiName: "ledgerRecordsAction",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKnitwearBatch,
    metadata: {
      apiName: "recordedBatch",
      displayName: "recordedBatch",
      pluralDisplayName: "recordedBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entryId",
});

export const actionProposeKnittingBatch = defineCreateObjectAction({
  objectType: objKnitwearBatch,
  apiName: "propose-knitting-batch",
  displayName: "Propose Knitting Batch",
  description: "Advisor LLM drafts a new knitting production batch proposal with output-quality parameters for governor review.",
  status: "active",
  parameterConfiguration: {
    batchId: reqStr(),
    machineLineId: reqStr(),
    garmentType: reqStr(),
    yarnComposition: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleMachineMaintenance = defineCreateObjectAction({
  objectType: objMaintenanceSchedule,
  apiName: "schedule-machine-maintenance",
  displayName: "Schedule Machine Maintenance",
  description: "Advisor LLM proposes a maintenance schedule for a knitting machine line, requiring governor approval before execution.",
  status: "active",
  parameterConfiguration: {
    scheduleId: reqStr(),
    machineId: reqStr(),
    scheduledAt: reqTs(),
    maintenanceType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagQualityDefect = defineCreateObjectAction({
  objectType: objQualityDefect,
  apiName: "flag-quality-defect",
  displayName: "Flag Quality Defect",
  description: "Records a quality defect or safety concern detected during knitting or linking operations.",
  status: "active",
  parameterConfiguration: {
    defectId: reqStr(),
    batchId: reqStr(),
    defectType: reqStr(),
    severity: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchShipment = defineCreateObjectAction({
  objectType: objShipmentOrder,
  apiName: "dispatch-shipment",
  displayName: "Dispatch Shipment",
  description: "Coordinates the outbound dispatch of finished knitted garments from a production batch.",
  status: "active",
  parameterConfiguration: {
    shipmentId: reqStr(),
    destinationRegion: reqStr(),
    totalGarments: reqInt(),
    dispatchedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernorDecision = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "approve-governor-decision",
  displayName: "Approve Governor Decision",
  description: "Records the governor's approval or rejection decision as an append-only ledger entry.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    actionType: reqStr(),
    actorId: reqStr(),
    recordedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
