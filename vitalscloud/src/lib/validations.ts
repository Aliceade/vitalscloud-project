import { z } from "zod";

export const vitalStatusSchema = z.enum(["stable", "watch", "critical"]);
export type VitalStatus = z.infer<typeof vitalStatusSchema>;

export const trendDirectionSchema = z.enum(["up", "down", "flat"]);
export type TrendDirection = z.infer<typeof trendDirectionSchema>;

export const patientAlertSeveritySchema = z.enum(["info", "warning", "critical"]);
export type PatientAlertSeverity = z.infer<typeof patientAlertSeveritySchema>;

export const vitalTypeSchema = z.enum([
  "heartRate",
  "bloodPressure",
  "oxygenSaturation",
  "temperature",
  "respiratoryRate",
  "glucose",
  "ecg"
]);
export type VitalType = z.infer<typeof vitalTypeSchema>;

export const trendSchema = z.object({
  direction: trendDirectionSchema,
  value: z.string(),
  caption: z.string().min(1)
});

export const bloodPressureSchema = z.object({
  systolic: z.number().int().min(40).max(260),
  diastolic: z.number().int().min(20).max(180)
});

export const vitalReadingSchema = z.object({
  id: z.string().min(1),
  type: vitalTypeSchema,
  label: z.string().min(1),
  value: z.union([z.number(), z.string()]),
  unit: z.string().min(1),
  status: vitalStatusSchema,
  trend: trendSchema,
  threshold: z
    .object({
      low: z.number().optional(),
      high: z.number().optional()
    })
    .optional(),
  recordedAt: z.string().datetime(),
  source: z.string().min(1)
});

export const patientSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  age: z.number().int().min(0).max(120),
  mrn: z.string().min(1),
  ward: z.string().min(1),
  physician: z.string().min(1),
  room: z.string().min(1),
  riskLevel: vitalStatusSchema,
  monitoringMode: z.enum(["continuous", "scheduled", "escalated"]),
  allergyFlag: z.boolean(),
  adherenceScore: z.number().int().min(0).max(100)
});

export const alertSchema = z.object({
  id: z.string().min(1),
  severity: patientAlertSeveritySchema,
  title: z.string().min(1),
  details: z.string().min(1),
  createdAt: z.string().datetime(),
  acknowledged: z.boolean()
});

export const dashboardSnapshotSchema = z.object({
  facility: z.string().min(1),
  generatedAt: z.string().datetime(),
  patient: patientSchema,
  vitals: z.array(vitalReadingSchema).min(1),
  alerts: z.array(alertSchema),
  latencyMs: z.number().int().nonnegative(),
  encryption: z.object({
    inTransit: z.boolean(),
    atRest: z.boolean(),
    status: z.string().min(1)
  }),
  connectivity: z.object({
    deviceOnline: z.boolean(),
    cloudSyncHealthy: z.boolean(),
    packetLossPercent: z.number().min(0).max(100)
  })
});

export type VitalReading = z.infer<typeof vitalReadingSchema>;
export type PatientRecord = z.infer<typeof patientSchema>;
export type AlertRecord = z.infer<typeof alertSchema>;
export type DashboardSnapshot = z.infer<typeof dashboardSnapshotSchema>;

export function validateDashboardSnapshot(input: unknown): DashboardSnapshot {
  return dashboardSnapshotSchema.parse(input);
}

export function isEscalationRequired(snapshot: DashboardSnapshot): boolean {
  return (
    snapshot.vitals.some((vital) => vital.status === "critical") ||
    snapshot.alerts.some((alert) => alert.severity === "critical" && !alert.acknowledged) ||
    snapshot.latencyMs > 750
  );
}
