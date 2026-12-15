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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-1511 under ADR-2608130100 and ADR-0093.",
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

export const objHideLot = defineObject({
  apiName: "HideLot",
  displayName: "Hide Lot",
  pluralDisplayName: "Hide Lots",
  description: "A batch of raw hides received at the tannery plant, tracked from intake through tanning and grading.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    lotIdentifier: str(),
    originRegion: str(),
    hideCount: int(),
    intakeTimestamp: ts(),
    gradeClassification: str(),
    isChromeTanned: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTanningProcess = defineObject({
  apiName: "TanningProcess",
  displayName: "Tanning Process",
  pluralDisplayName: "Tanning Processes",
  description: "A record of a specific tanning process step applied to a hide lot, including drum parameters and chemical usage.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    processIdentifier: str(),
    processType: str(),
    drumDurationMinutes: int(),
    chemicalConcentration: dbl(),
    startedAt: ts(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPlantEquipment = defineObject({
  apiName: "PlantEquipment",
  displayName: "Plant Equipment",
  pluralDisplayName: "Plant Equipments",
  description: "A piece of tannery plant equipment such as a tanning drum, finishing line, or effluent treatment unit.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    equipmentIdentifier: str(),
    equipmentCategory: str(),
    installationDate: ts(),
    operatingHours: dbl(),
    isOperational: bool(),
    lastMaintenanceDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyConcern = defineObject({
  apiName: "SafetyConcern",
  displayName: "Safety Concern",
  pluralDisplayName: "Safety Concerns",
  description: "A flagged safety or environmental concern such as chromium VI exposure, effluent hazard, or worker-safety issue.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    concernIdentifier: str(),
    concernType: str(),
    severityLevel: int(),
    flaggedAt: ts(),
    isEscalated: bool(),
    resolutionNotes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLeatherShipment = defineObject({
  apiName: "LeatherShipment",
  displayName: "Leather Shipment",
  pluralDisplayName: "Leather Shipments",
  description: "An outbound shipment of finished leather products coordinated from the tannery plant.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    shipmentIdentifier: str(),
    destinationRegion: str(),
    totalWeightKg: dbl(),
    dispatchedAt: ts(),
    isDelivered: bool(),
    carrierName: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProductionBatch = defineObject({
  apiName: "ProductionBatch",
  displayName: "Production Batch",
  pluralDisplayName: "Production Batchs",
  description: "A production batch record linking hide lots, tanning processes, and output quality data for a single production run.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    batchIdentifier: str(),
    outputQualityScore: dbl(),
    yieldPercentage: dbl(),
    batchStartedAt: ts(),
    batchCompletedAt: ts(),
    isQualityApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHideLotContainsProcess = defineLink({
  apiName: "hideLotContainsProcess",
  one: {
    object: objHideLot,
    metadata: {
      apiName: "tanningProcesses",
      displayName: "tanningProcesses",
      pluralDisplayName: "tanningProcesses",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTanningProcess,
    metadata: {
      apiName: "sourceHideLot",
      displayName: "sourceHideLot",
      pluralDisplayName: "sourceHideLot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTanningProcessUsesEquipment = defineLink({
  apiName: "tanningProcessUsesEquipment",
  one: {
    object: objTanningProcess,
    metadata: {
      apiName: "usedEquipment",
      displayName: "usedEquipment",
      pluralDisplayName: "usedEquipment",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPlantEquipment,
    metadata: {
      apiName: "processesRunOn",
      displayName: "processesRunOn",
      pluralDisplayName: "processesRunOn",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProductionBatchCoversHideLot = defineLink({
  apiName: "productionBatchCoversHideLot",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "coveredHideLots",
      displayName: "coveredHideLots",
      pluralDisplayName: "coveredHideLots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHideLot,
    metadata: {
      apiName: "batchRecord",
      displayName: "batchRecord",
      pluralDisplayName: "batchRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSafetyConcernRelatesToEquipment = defineLink({
  apiName: "safetyConcernRelatesToEquipment",
  one: {
    object: objSafetyConcern,
    metadata: {
      apiName: "relatedEquipment",
      displayName: "relatedEquipment",
      pluralDisplayName: "relatedEquipment",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPlantEquipment,
    metadata: {
      apiName: "concernsFlaggedOn",
      displayName: "concernsFlaggedOn",
      pluralDisplayName: "concernsFlaggedOn",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProductionBatchYieldsShipment = defineLink({
  apiName: "productionBatchYieldsShipment",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "yieldedShipments",
      displayName: "yieldedShipments",
      pluralDisplayName: "yieldedShipments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLeatherShipment,
    metadata: {
      apiName: "sourceBatch",
      displayName: "sourceBatch",
      pluralDisplayName: "sourceBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionLogProductionBatch = defineCreateObjectAction({
  objectType: objProductionBatch,
  apiName: "log-production-batch",
  displayName: "Log Production Batch",
  description: "Create or update a production batch record with hide-lot references, tanning process data, and output quality metrics.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    batchIdentifier: reqStr(),
    outputQualityScore: reqDbl(),
    yieldPercentage: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleMaintenance = defineCreateObjectAction({
  objectType: objPlantEquipment,
  apiName: "schedule-maintenance",
  displayName: "Schedule Maintenance",
  description: "Propose a maintenance schedule for tanning-drum or finishing-line equipment based on operating hours and last maintenance date.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    equipmentIdentifier: reqStr(),
    equipmentCategory: reqStr(),
    installationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcern,
  apiName: "flag-safety-concern",
  displayName: "Flag Safety Concern",
  description: "Create a new safety concern record for chromium VI, effluent hazard, or worker-safety issues and escalate to the plant operator.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concernIdentifier: reqStr(),
    concernType: reqStr(),
    severityLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCoordinateShipment = defineCreateObjectAction({
  objectType: objLeatherShipment,
  apiName: "coordinate-shipment",
  displayName: "Coordinate Shipment",
  description: "Create or update an outbound leather shipment record linking it to a production batch with destination and carrier details.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    shipmentIdentifier: reqStr(),
    destinationRegion: reqStr(),
    totalWeightKg: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveBatchQuality = defineCreateObjectAction({
  objectType: objProductionBatch,
  apiName: "approve-batch-quality",
  displayName: "Approve Batch Quality",
  description: "Mark a production batch as quality-approved after reviewing output quality score and yield percentage.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    batchIdentifier: reqStr(),
    outputQualityScore: reqDbl(),
    yieldPercentage: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
