import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// Fictional ABES Cloud rate card (INR). Replace with the official rate card
// from the faculty Problem 2 document if its values differ.
export const RATE_CARD = {
  compute: { small: 2.0, medium: 4.0, large: 8.0 }, // per VM-hour
  storage: 1.5,                                    // per GB-month
  database: { basic: 450, standard: 900 },         // per month
  bandwidth: 0.8                                  // per GB
};

function numberInRange(value, min, max, label) {
  const n = Number(value);
  if (!Number.isFinite(n) || n < min || n > max) {
    throw new Error(`${label} must be between ${min} and ${max}.`);
  }
  return n;
}

app.get("/health", (_req, res) => {
  res.status(200).json({
    status: "ok",
    service: "CloudWise API",
    timestamp: new Date().toISOString()
  });
});

app.get("/api/rate-card", (_req, res) => res.json(RATE_CARD));

app.post("/api/advisor", (req, res) => {
  const { control, teamSize, customSoftware, traffic, dataSensitivity } = req.body;
  let serviceModel = "PaaS";
  let serviceReason = "The team wants to build and deploy an application without managing servers.";
  if (control === "high" || customSoftware === true) {
    serviceModel = "IaaS";
    serviceReason = "The workload needs infrastructure control or custom server configuration.";
  } else if (customSoftware === false && teamSize >= 10) {
    serviceModel = "SaaS";
    serviceReason = "A ready-to-use application is preferable to building and maintaining one.";
  }

  let deploymentModel = "Public Cloud";
  let deploymentReason = "A public cloud is cost-effective and can scale with changing demand.";
  if (dataSensitivity === "high") {
    deploymentModel = "Private Cloud";
    deploymentReason = "Sensitive data and stricter control requirements favour a private environment.";
  } else if (dataSensitivity === "medium" && traffic === "variable") {
    deploymentModel = "Hybrid Cloud";
    deploymentReason = "Keep sensitive workloads controlled while using public resources for demand spikes.";
  } else if (teamSize >= 50) {
    deploymentModel = "Community Cloud";
    deploymentReason = "A shared environment may suit multiple departments with common governance needs.";
  }

  res.json({ serviceModel, serviceReason, deploymentModel, deploymentReason });
});

app.post("/api/cost/estimate", (req, res) => {
  try {
    const vmSize = req.body.vmSize || "small";
    if (!RATE_CARD.compute[vmSize]) throw new Error("Choose a valid VM size.");
    const vmCount = numberInRange(req.body.vmCount ?? 1, 1, 100, "VM count");
    const hours = numberInRange(req.body.hours ?? 730, 1, 744, "Hours per month");
    const storageGB = numberInRange(req.body.storageGB ?? 20, 0, 100000, "Storage");
    const bandwidthGB = numberInRange(req.body.bandwidthGB ?? 10, 0, 100000, "Bandwidth");
    const database = req.body.database || "basic";
    if (!RATE_CARD.database[database]) throw new Error("Choose a valid database tier.");

    const compute = vmCount * hours * RATE_CARD.compute[vmSize];
    const storage = storageGB * RATE_CARD.storage;
    const dataTransfer = bandwidthGB * RATE_CARD.bandwidth;
    const databaseCost = RATE_CARD.database[database];
    const total = compute + storage + dataTransfer + databaseCost;
    res.json({
      currency: "INR", breakdown: {
        compute: round(compute), storage: round(storage),
        bandwidth: round(dataTransfer), database: round(databaseCost)
      }, total: round(total), assumptions: "730 hours/month; fictional ABES Cloud rate card."
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

function round(n) { return Math.round(n * 100) / 100; }

app.post("/api/autoscale", (req, res) => {
  const base = Math.max(1, Math.min(20, Number(req.body.baseInstances) || 2));
  const threshold = Math.max(20, Math.min(95, Number(req.body.threshold) || 65));
  const seed = Math.max(1, Math.min(99, Number(req.body.seed) || 73));
  // Reproducible 24-hour demand curve. The seed changes the peak intensity.
  const hours = Array.from({ length: 24 }, (_, hour) => {
    const morning = Math.exp(-Math.pow((hour - 10) / 3.2, 2));
    const evening = Math.exp(-Math.pow((hour - 19) / 3.5, 2));
    const wave = 0.18 + 0.58 * morning + 0.48 * evening;
    const utilization = Math.round(Math.min(100, wave * (55 + seed * 0.55)));
    const instances = Math.max(base, Math.min(20,
      Math.ceil(base * Math.max(1, utilization / threshold))));
    return { hour: `${String(hour).padStart(2, "0")}:00`, utilization, instances };
  });
  const minInstances = Math.min(...hours.map(x => x.instances));
  const maxInstances = Math.max(...hours.map(x => x.instances));
  const avgInstances = round(hours.reduce((s, x) => s + x.instances, 0) / 24);
  res.json({ hours, summary: { minInstances, maxInstances, avgInstances, threshold } });
});

app.listen(PORT, () => console.log(`CloudWise API running on port ${PORT}`));
