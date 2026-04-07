"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  BellRing,
  Brain,
  Clock3,
  Cloud,
  HeartPulse,
  RefreshCw,
  ShieldCheck,
  Stethoscope,
  Thermometer,
  Wifi,
  Droplets,
  Gauge,
  Users
} from "lucide-react";

import { VitalCard } from "@/components/VitalCard";
import {
  dashboardSnapshotSchema,
  isEscalationRequired,
  type DashboardSnapshot,
  type VitalReading
} from "@/lib/validations";

const refreshIntervalMs = 4500;
const observedAtIso = "2026-03-31T09:20:00.000Z";

const patientSnapshots: DashboardSnapshot[] = [
  {
    facility: "VitalsCloud Remote Care Center",
    generatedAt: observedAtIso,
    patient: {
      id: "patient-001",
      name: "Amina Okafor",
      age: 68,
      mrn: "VC-44821",
      ward: "Cardiac Remote Care",
      physician: "Dr. Helena Grant",
      room: "Home Monitoring / Zone A",
      riskLevel: "watch",
      monitoringMode: "continuous",
      allergyFlag: true,
      adherenceScore: 97
    },
    vitals: [
      {
        id: "hr",
        type: "heartRate",
        label: "Heart Rate",
        value: 86,
        unit: "bpm",
        status: "watch",
        trend: {
          direction: "up",
          value: "+4",
          caption: "vs 10 min"
        },
        threshold: {
          low: 60,
          high: 100
        },
        recordedAt: observedAtIso,
        source: "Wearable ECG"
      },
      {
        id: "spo2",
        type: "oxygenSaturation",
        label: "SpO₂",
        value: 95,
        unit: "%",
        status: "stable",
        trend: {
          direction: "flat",
          value: "0.0",
          caption: "stable"
        },
        threshold: {
          low: 92,
          high: 100
        },
        recordedAt: observedAtIso,
        source: "Pulse oximeter"
      },
      {
        id: "temp",
        type: "temperature",
        label: "Temperature",
        value: 37.1,
        unit: "°C",
        status: "stable",
        trend: {
          direction: "down",
          value: "-0.2",
          caption: "since check-in"
        },
        threshold: {
          low: 36.0,
          high: 37.8
        },
        recordedAt: observedAtIso,
        source: "Skin patch"
      },
      {
        id: "rr",
        type: "respiratoryRate",
        label: "Respiratory Rate",
        value: 18,
        unit: "rpm",
        status: "stable",
        trend: {
          direction: "flat",
          value: "0",
          caption: "steady"
        },
        threshold: {
          low: 12,
          high: 20
        },
        recordedAt: observedAtIso,
        source: "Thoracic band"
      }
    ],
    alerts: [
      {
        id: "alert-001",
        severity: "warning",
        title: "Activity trend elevated",
        details: "The last two activity windows show a mild increase in exertion after medication intake.",
        createdAt: "2026-03-31T09:12:00.000Z",
        acknowledged: false
      },
      {
        id: "alert-002",
        severity: "info",
        title: "Device sync verified",
        details: "Encrypted telemetry confirmed from all paired devices within the last 30 seconds.",
        createdAt: "2026-03-31T09:18:00.000Z",
        acknowledged: true
      }
    ],
    latencyMs: 118,
    encryption: {
      inTransit: true,
      atRest: true,
      status: "AES-256 and TLS 1.3 active"
    },
    connectivity: {
      deviceOnline: true,
      cloudSyncHealthy: true,
      packetLossPercent: 0.8
    }
  },
  {
    facility: "VitalsCloud Remote Care Center",
    generatedAt: observedAtIso,
    patient: {
      id: "patient-002",
      name: "Chinedu Mensah",
      age: 54,
      mrn: "VC-55790",
      ward: "Metabolic Care",
      physician: "Dr. Nadia Patel",
      room: "Home Monitoring / Zone C",
      riskLevel: "stable",
      monitoringMode: "scheduled",
      allergyFlag: false,
      adherenceScore: 93
    },
    vitals: [
      {
        id: "hr",
        type: "heartRate",
        label: "Heart Rate",
        value: 72,
        unit: "bpm",
        status: "stable",
        trend: {
          direction: "flat",
          value: "+1",
          caption: "vs baseline"
        },
        threshold: {
          low: 60,
          high: 100
        },
        recordedAt: observedAtIso,
        source: "Smartwatch"
      },
      {
        id: "glucose",
        type: "glucose",
        label: "Glucose",
        value: 118,
        unit: "mg/dL",
        status: "stable",
        trend: {
          direction: "down",
          value: "-6",
          caption: "post meal"
        },
        threshold: {
          low: 70,
          high: 180
        },
        recordedAt: observedAtIso,
        source: "Connected glucometer"
      },
      {
        id: "bp",
        type: "bloodPressure",
        label: "Blood Pressure",
        value: "124/78",
        unit: "mmHg",
        status: "stable",
        trend: {
          direction: "down",
          value: "-3",
          caption: "systolic trend"
        },
        recordedAt: observedAtIso,
        source: "Cuff monitor"
      },
      {
        id: "spo2",
        type: "oxygenSaturation",
        label: "SpO₂",
        value: 97,
        unit: "%",
        status: "stable",
        trend: {
          direction: "flat",
          value: "0.0",
          caption: "stable"
        },
        threshold: {
          low: 92,
          high: 100
        },
        recordedAt: observedAtIso,
        source: "Pulse oximeter"
      }
    ],
    alerts: [
      {
        id: "alert-003",
        severity: "info",
        title: "Adherence above target",
        details: "This patient completed the morning check-in and medication confirmation workflow.",
        createdAt: "2026-03-31T09:15:00.000Z",
        acknowledged: true
      }
    ],
    latencyMs: 92,
    encryption: {
      inTransit: true,
      atRest: true,
      status: "AES-256 and TLS 1.3 active"
    },
    connectivity: {
      deviceOnline: true,
      cloudSyncHealthy: true,
      packetLossPercent: 0.2
    }
  },
  {
    facility: "VitalsCloud Remote Care Center",
    generatedAt: observedAtIso,
    patient: {
      id: "patient-003",
      name: "Fatima Bello",
      age: 76,
      mrn: "VC-67140",
      ward: "Post-Discharge Observation",
      physician: "Dr. Marcus Lee",
      room: "Home Monitoring / Zone B",
      riskLevel: "critical",
      monitoringMode: "escalated",
      allergyFlag: false,
      adherenceScore: 86
    },
    vitals: [
      {
        id: "hr",
        type: "heartRate",
        label: "Heart Rate",
        value: 102,
        unit: "bpm",
        status: "critical",
        trend: {
          direction: "up",
          value: "+11",
          caption: "rapid change"
        },
        threshold: {
          low: 60,
          high: 100
        },
        recordedAt: observedAtIso,
        source: "Wearable ECG"
      },
      {
        id: "spo2",
        type: "oxygenSaturation",
        label: "SpO₂",
        value: 91,
        unit: "%",
        status: "critical",
        trend: {
          direction: "down",
          value: "-3",
          caption: "below threshold"
        },
        threshold: {
          low: 92,
          high: 100
        },
        recordedAt: observedAtIso,
        source: "Pulse oximeter"
      },
      {
        id: "temp",
        type: "temperature",
        label: "Temperature",
        value: 38.4,
        unit: "°C",
        status: "watch",
        trend: {
          direction: "up",
          value: "+0.6",
          caption: "febrile trend"
        },
        threshold: {
          low: 36.0,
          high: 37.8
        },
        recordedAt: observedAtIso,
        source: "Skin patch"
      },
      {
        id: "rr",
        type: "respiratoryRate",
        label: "Respiratory Rate",
        value: 24,
        unit: "rpm",
        status: "watch",
        trend: {
          direction: "up",
          value: "+4",
          caption: "closely monitored"
        },
        threshold: {
          low: 12,
          high: 20
        },
        recordedAt: observedAtIso,
        source: "Thoracic band"
      }
    ],
    alerts: [
      {
        id: "alert-004",
        severity: "critical",
        title: "Immediate review required",
        details: "Two critical signals and one fever trend require clinical escalation and a nurse callback.",
        createdAt: "2026-03-31T09:19:00.000Z",
        acknowledged: false
      }
    ],
    latencyMs: 203,
    encryption: {
      inTransit: true,
      atRest: true,
      status: "AES-256 and TLS 1.3 active"
    },
    connectivity: {
      deviceOnline: true,
      cloudSyncHealthy: true,
      packetLossPercent: 1.1
    }
  }
] as const;

function formatRelativeTime(dateIso: string) {
  const date = new Date(dateIso);
  const diff = Date.now() - date.getTime();
  const minutes = Math.max(1, Math.round(diff / 60000));

  if (minutes < 60) {
    return `${minutes} min ago`;
  }

  const hours = Math.round(minutes / 60);
  return `${hours} hr ago`;
}

function makeObservedVitals(snapshot: DashboardSnapshot, step: number): DashboardSnapshot {
  const nextVitals: VitalReading[] = snapshot.vitals.map((vital, index) => {
    if (typeof vital.value === "string") {
      return {
        ...vital,
        recordedAt: new Date(Date.now()).toISOString()
      };
    }

    const jitter = ((step + index) % 3) - 1;

    if (vital.type === "temperature") {
      const nextValue = Math.max(35.6, Math.min(39.5, Number((vital.value + jitter * 0.1).toFixed(1))));
      return {
        ...vital,
        value: nextValue,
        status: nextValue >= 38 || nextValue < 36 ? "watch" : "stable",
        trend: {
          ...vital.trend,
          direction: nextValue > Number(vital.value) ? "up" : nextValue < Number(vital.value) ? "down" : "flat"
        },
        recordedAt: new Date(Date.now()).toISOString()
      };
    }

    const nextValue = Math.max(0, Math.round(Number(vital.value) + jitter));
    const nextStatus =
      vital.type === "oxygenSaturation"
        ? nextValue < 92
          ? "critical"
          : nextValue < 95
            ? "watch"
            : "stable"
        : vital.type === "heartRate"
          ? nextValue > 100 || nextValue < 55
            ? "critical"
            : nextValue > 90
              ? "watch"
              : "stable"
          : nextValue > 20
            ? "watch"
            : "stable";

    return {
      ...vital,
      value: nextValue,
      status: nextStatus,
      trend: {
        ...vital.trend,
        direction: nextValue > Number(vital.value) ? "up" : nextValue < Number(vital.value) ? "down" : "flat",
        value: `${nextValue >= Number(vital.value) ? "+" : ""}${nextValue - Number(vital.value)}`
      },
      recordedAt: new Date(Date.now()).toISOString()
    };
  });

  const alerts = [...snapshot.alerts];
  const hasEscalation = nextVitals.some((vital) => vital.status === "critical");

  if (hasEscalation && !alerts.some((alert) => alert.severity === "critical")) {
    alerts.unshift({
      id: `auto-${Date.now()}`,
      severity: "critical",
      title: "Automated threshold breach",
      details:
        "One or more live signals crossed the critical threshold and have been queued for clinical review.",
      createdAt: new Date(Date.now()).toISOString(),
      acknowledged: false
    });
  }

  const updatedSnapshot = {
    ...snapshot,
    generatedAt: new Date(Date.now()).toISOString(),
    vitals: nextVitals,
    alerts,
    latencyMs: Math.max(60, Math.round(snapshot.latencyMs + ((step % 5) - 2) * 12)),
    connectivity: {
      ...snapshot.connectivity,
      packetLossPercent: Math.max(
        0,
        Number((snapshot.connectivity.packetLossPercent + ((step % 3) - 1) * 0.1).toFixed(1))
      )
    }
  };

  return dashboardSnapshotSchema.parse(updatedSnapshot);
}

function statusTone(status: DashboardSnapshot["patient"]["riskLevel"]) {
  switch (status) {
    case "critical":
      return "bg-danger-500/15 text-danger-100 ring-danger-500/20";
    case "watch":
      return "bg-warning-500/15 text-warning-100 ring-warning-500/20";
    default:
      return "bg-clinic-500/15 text-clinic-100 ring-clinic-500/20";
  }
}

export default function DashboardPage() {
  const initialSnapshot = useMemo(() => dashboardSnapshotSchema.parse(patientSnapshots[0]), []);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [snapshot, setSnapshot] = useState<DashboardSnapshot>(initialSnapshot);
  const [lastManualRefresh, setLastManualRefresh] = useState(new Date());
  const tickRef = useRef(0);

  useEffect(() => {
    const timer = setInterval(() => {
      tickRef.current += 1;
      setSnapshot((current) => makeObservedVitals(current, tickRef.current));
    }, refreshIntervalMs);

    return () => {
      clearInterval(timer);
    };
  }, []);

  useEffect(() => {
    const selected = dashboardSnapshotSchema.parse(patientSnapshots[selectedIndex]);
    setSnapshot(selected);
    setLastManualRefresh(new Date());
  }, [selectedIndex]);

  const currentEscalation = isEscalationRequired(snapshot);
  const vitals = useMemo(() => snapshot.vitals, [snapshot.vitals]);

  const summaryCards = useMemo(
    () => [
      {
        icon: Wifi,
        label: "Latency",
        value: `${snapshot.latencyMs} ms`,
        helper: snapshot.latencyMs < 150 ? "Within operational target" : "Review telemetry route"
      },
      {
        icon: ShieldCheck,
        label: "Encryption",
        value: snapshot.encryption.status,
        helper: snapshot.encryption.inTransit && snapshot.encryption.atRest ? "ePHI protected" : "Harden immediately"
      },
      {
        icon: Cloud,
        label: "Cloud Sync",
        value: snapshot.connectivity.cloudSyncHealthy ? "Healthy" : "Degraded",
        helper: `${snapshot.connectivity.packetLossPercent.toFixed(1)}% packet loss`
      },
      {
        icon: Clock3,
        label: "Monitoring",
        value: snapshot.patient.monitoringMode,
        helper: `${snapshot.patient.adherenceScore}% adherence`
      }
    ],
    [snapshot]
  );

  const recentAlerts = snapshot.alerts.slice(0, 3);
  const vitalIcons: Record<VitalReading["type"], typeof HeartPulse> = {
    heartRate: HeartPulse,
    bloodPressure: Gauge,
    oxygenSaturation: Droplets,
    temperature: Thermometer,
    respiratoryRate: Stethoscope,
    glucose: Activity,
    ecg: Activity
  };

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
      <section className="glass-panel rounded-[2rem] p-6 sm:p-8">
        <div className="flex flex-col gap-6 xl:flex-row xl:items-start xl:justify-between">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1 text-xs font-medium text-clinic-100 ring-1 ring-clinic-500/20">
              <Activity className="h-3.5 w-3.5" aria-hidden="true" />
              Real-time patient monitoring
            </div>

            <h1 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
              VitalsCloud clinical command center
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">
              A latency-aware remote patient monitoring interface designed for secure triage, rapid
              clinical visibility, and disciplined handling of electronic protected health information.
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ring-1 ${statusTone(snapshot.patient.riskLevel)}`}>
                <span className={`h-2 w-2 rounded-full ${currentEscalation ? "bg-danger-300" : "bg-clinic-300"}`} />
                {currentEscalation ? "Escalation queued" : "Clinical watch active"}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1 text-xs font-medium text-slate-200 ring-1 ring-white/10">
                <ShieldCheck className="h-3.5 w-3.5 text-clinic-300" />
                HIPAA-conscious by design
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1 text-xs font-medium text-slate-200 ring-1 ring-white/10">
                <Brain className="h-3.5 w-3.5 text-monitor-300" />
                Type-safe validation with Zod
              </span>
            </div>
          </div>

          <div className="glass-panel w-full rounded-[1.75rem] p-5 xl:max-w-sm">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Current patient</p>
                <h2 className="mt-2 text-xl font-semibold text-white">{snapshot.patient.name}</h2>
                <p className="mt-1 text-sm text-slate-400">
                  {snapshot.patient.age} years · MRN {snapshot.patient.mrn}
                </p>
              </div>
              <div className="rounded-2xl bg-white/5 p-3 ring-1 ring-white/10">
                <Users className="h-5 w-5 text-clinic-200" />
              </div>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
              {[
                ["Ward", snapshot.patient.ward],
                ["Physician", snapshot.patient.physician],
                ["Room", snapshot.patient.room]
              ].map(([label, value]) => (
                <div key={label} className="rounded-2xl bg-white/5 px-4 py-3 ring-1 ring-white/10">
                  <div className="text-[11px] uppercase tracking-[0.18em] text-slate-400">{label}</div>
                  <div className="mt-1 text-sm font-medium text-slate-100">{value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="metric-grid">
        {summaryCards.map((card) => (
          <article key={card.label} className="glass-panel rounded-3xl p-5">
            <div className="flex items-center justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/6 ring-1 ring-white/10">
                <card.icon className="h-5 w-5 text-clinic-200" aria-hidden="true" />
              </div>
              <ArrowRight className="h-4 w-4 text-slate-500" aria-hidden="true" />
            </div>
            <p className="mt-5 text-xs uppercase tracking-[0.18em] text-slate-400">{card.label}</p>
            <p className="mt-2 text-2xl font-semibold text-white">{card.value}</p>
            <p className="mt-2 text-sm text-slate-400">{card.helper}</p>
          </article>
        ))}
      </section>

      <section className="content-grid">
        <div className="space-y-6">
          <div className="glass-panel rounded-[2rem] p-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="text-xl font-semibold text-white">Vitals stream</h2>
                <p className="mt-1 text-sm text-slate-400">
                  Live signal changes are lightly simulated to demonstrate a responsive, type-validated UI.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {patientSnapshots.map((patient, index) => {
                  const active = index === selectedIndex;
                  return (
                    <button
                      key={patient.patient.id}
                      type="button"
                      onClick={() => setSelectedIndex(index)}
                      className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                        active
                          ? "bg-clinic-500 text-slate-950 shadow-pulse"
                          : "bg-white/5 text-slate-200 ring-1 ring-white/10 hover:bg-white/10"
                      }`}
                    >
                      {patient.patient.name.split(" ")[0]}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {vitals.map((vital) => {
                const Icon = vitalIcons[vital.type];
                const label = vital.type === "bloodPressure" ? "Blood Pressure" : vital.label;

                return (
                  <VitalCard
                    key={vital.id}
                    icon={Icon}
                    title={label}
                    value={vital.value}
                    unit={vital.unit}
                    subtitle={`${vital.source} · ${vital.type === "bloodPressure" ? "validated twice" : "sampled continuously"}`}
                    status={vital.status}
                    trend={vital.trend}
                    recordedAt={formatRelativeTime(vital.recordedAt)}
                  />
                );
              })}
            </div>
          </div>

          <div className="glass-panel rounded-[2rem] p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold text-white">Clinical alerts</h2>
                <p className="mt-1 text-sm text-slate-400">
                  Alerts are prioritized to reduce response delay and support escalation decisions.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSnapshot((current) => makeObservedVitals(current, tickRef.current + 11));
                  setLastManualRefresh(new Date());
                }}
                className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-sm font-medium text-slate-100 ring-1 ring-white/10 hover:bg-white/10"
              >
                <RefreshCw className="h-4 w-4" />
                Refresh now
              </button>
            </div>

            <div className="mt-5 space-y-3">
              {recentAlerts.map((alert) => {
                const alertStyles =
                  alert.severity === "critical"
                    ? "border-danger-500/20 bg-danger-500/10 text-danger-50"
                    : alert.severity === "warning"
                      ? "border-warning-500/20 bg-warning-500/10 text-warning-50"
                      : "border-clinic-500/20 bg-clinic-500/10 text-clinic-50";

                const icon =
                  alert.severity === "critical" ? (
                    <AlertTriangle className="h-5 w-5 text-danger-200" />
                  ) : alert.severity === "warning" ? (
                    <BellRing className="h-5 w-5 text-warning-200" />
                  ) : (
                    <ShieldCheck className="h-5 w-5 text-clinic-200" />
                  );

                return (
                  <article key={alert.id} className={`rounded-2xl border p-4 ${alertStyles}`}>
                    <div className="flex items-start gap-3">
                      <div className="rounded-2xl bg-white/5 p-2 ring-1 ring-white/10">{icon}</div>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-sm font-semibold">{alert.title}</h3>
                          <span className="rounded-full bg-white/10 px-2 py-0.5 text-[11px] uppercase tracking-[0.18em] text-white/80">
                            {alert.severity}
                          </span>
                        </div>
                        <p className="mt-1 text-sm leading-6 text-white/85">{alert.details}</p>
                        <p className="mt-2 text-xs text-white/70">
                          {formatRelativeTime(alert.createdAt)} ·{" "}
                          {alert.acknowledged ? "acknowledged" : "awaiting acknowledgement"}
                        </p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>

        <aside className="space-y-6">
          <div className="glass-panel rounded-[2rem] p-6">
            <h2 className="text-xl font-semibold text-white">Security posture</h2>
            <p className="mt-1 text-sm text-slate-400">
              Designed to reduce exposure while preserving observability across remote devices and cloud services.
            </p>

            <div className="mt-5 space-y-3">
              {[
                {
                  label: "Transport encryption",
                  value: snapshot.encryption.inTransit ? "Enabled" : "Disabled",
                  icon: ShieldCheck
                },
                {
                  label: "At-rest encryption",
                  value: snapshot.encryption.atRest ? "Enabled" : "Disabled",
                  icon: ShieldCheck
                },
                {
                  label: "Device connectivity",
                  value: snapshot.connectivity.deviceOnline ? "Connected" : "Offline",
                  icon: Wifi
                },
                {
                  label: "Sync health",
                  value: snapshot.connectivity.cloudSyncHealthy ? "Healthy" : "Degraded",
                  icon: Cloud
                }
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between rounded-2xl bg-white/5 px-4 py-3 ring-1 ring-white/10">
                  <div className="flex items-center gap-3">
                    <item.icon className="h-4 w-4 text-clinic-200" aria-hidden="true" />
                    <span className="text-sm text-slate-200">{item.label}</span>
                  </div>
                  <span className="text-sm font-medium text-white">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel rounded-[2rem] p-6">
            <h2 className="text-xl font-semibold text-white">Patient context</h2>
            <div className="mt-5 space-y-4 text-sm text-slate-300">
              <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Adherence score</p>
                <p className="mt-2 text-3xl font-semibold text-white">{snapshot.patient.adherenceScore}%</p>
                <p className="mt-1 text-slate-400">Medication and device check-in compliance.</p>
              </div>

              <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Last manual refresh</p>
                <p className="mt-2 text-base font-medium text-white">
                  {lastManualRefresh.toLocaleTimeString("en-GB", {
                    hour: "2-digit",
                    minute: "2-digit",
                    second: "2-digit"
                  })}
                </p>
                <p className="mt-1 text-slate-400">Operator initiated update to confirm a current view.</p>
              </div>

              <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Latency lens</p>
                <p className="mt-2 flex items-center gap-2 text-base font-medium text-white">
                  <Gauge className="h-4 w-4 text-monitor-200" />
                  {snapshot.latencyMs < 150 ? "Low-latency path maintained" : "Attention required"}
                </p>
                <p className="mt-1 text-slate-400">
                  The interface highlights synchronization delay because response speed directly affects triage.
                </p>
              </div>
            </div>
          </div>

          <div className="glass-panel rounded-[2rem] p-6">
            <h2 className="text-xl font-semibold text-white">Monitoring principles</h2>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-300">
              <li className="flex gap-3">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-clinic-300" />
                Validation is enforced before dashboard rendering so malformed medical data cannot silently propagate.
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-clinic-300" />
                The UI separates secure telemetry from clinical content to support cleaner governance boundaries.
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-clinic-300" />
                Latency and packet-loss indicators stay visible because remote care requires operational awareness, not only measurements.
              </li>
            </ul>
          </div>
        </aside>
      </section>
    </main>
  );
}
