import "dotenv/config";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === "production";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { "User-Agent": "aistudio-build" } },
});

const MODEL_ID = "gemini-helium";

const LANGUAGE_INSTRUCTIONS: Record<string, string> = {
  en: "Respond in clear, practical English suitable for farmers and agronomists in Pakistan.",
  roman_ur:
    "Respond in natural, easy-to-read Roman Urdu (Pakistani Urdu written in Latin script, e.g., 'Patton par peele dhabbe nazar aa rahe hain'). Keep scientific names and standard chemical active ingredient names in standard English/scientific form.",
  ur: "Respond in clear, natural Pakistani Urdu script (اردو). Keep scientific binomial names and chemical active ingredient names in English/parentheses where helpful for agricultural store accuracy.",
};

interface DiagnoseRequestBody {
  province: string;
  district?: string;
  crop: string;
  growthStage: string;
  symptoms?: string;
  language?: "en" | "roman_ur" | "ur";
  imageBase64?: string;
  imageMimeType?: string;
}

interface AdvisoryRequestBody {
  province: string;
  crop: string;
  growthStage: string;
  soilType: string;
  language?: "en" | "roman_ur" | "ur";
}

interface FollowUpMessage {
  role: "user" | "assistant";
  text: string;
}

interface FollowUpRequestBody {
  question: string;
  language?: "en" | "roman_ur" | "ur";
  history?: FollowUpMessage[];
  context: {
    crop: string;
    province: string;
    district?: string;
    growthStage?: string;
    diseaseName: string;
    scientificName?: string;
    severity: string;
    executiveSummary?: string;
    organicSteps?: string[];
    chemicalSummary?: string;
  };
}

interface ChatRequestBody {
  message: string;
  language?: "en" | "roman_ur" | "ur";
  province?: string;
  history?: FollowUpMessage[];
}

function getFriendlyApiError(err: unknown): { status: number; message: string } {
  const raw = err instanceof Error ? err.message : String(err);
  const lower = raw.toLowerCase();

  if (!process.env.GEMINI_API_KEY) {
    return {
      status: 503,
      message:
        "Gemini API key is not configured on the server. Please add GEMINI_API_KEY in Settings > Secrets.",
    };
  }
  if (lower.includes("api_key_invalid") || lower.includes("permission_denied") || lower.includes("403")) {
    return {
      status: 403,
      message:
        "API key authorization failed. Please verify your Gemini API key in Settings > Secrets.",
    };
  }
  if (lower.includes("resource_exhausted") || lower.includes("429") || lower.includes("quota")) {
    return {
      status: 429,
      message:
        "AI service rate limit reached. Please wait a moment and try again, or check your API quota.",
    };
  }
  if (lower.includes("400") || lower.includes("invalid_argument")) {
    return {
      status: 400,
      message:
        "The diagnostic request could not be processed. Please ensure your uploaded photo is a valid JPG, PNG, or WebP image.",
    };
  }

  return {
    status: 500,
    message:
      "Unable to complete AI analysis right now. Please try again in a few seconds.",
  };
}

const DIAGNOSIS_SCHEMA = {
  type: "object",
  properties: {
    diseaseName: {
      type: "string",
      description: "Primary identified crop disease, pest infestation, nutrient deficiency, or healthy status.",
    },
    scientificName: {
      type: "string",
      description: "Scientific binomial name of the pathogen/pest if applicable, or 'Abiotic / Physiological' or empty string.",
    },
    confidenceScore: {
      type: "integer",
      description: "Diagnostic confidence percentage between 0 and 100.",
    },
    severity: {
      type: "string",
      enum: ["Low", "Medium", "High", "Critical"],
      description: "Field risk severity level: Low, Medium, High, or Critical.",
    },
    executiveSummary: {
      type: "string",
      description: "Concise 2-3 sentence agronomic assessment explaining visual findings and immediate crop impact.",
    },
    likelyCause: {
      type: "string",
      description: "Clear explanation of the biological or environmental cause tailored to the province's agro-climate.",
    },
    organicSteps: {
      type: "array",
      items: { type: "string" },
      description: "4 to 5 numbered practical organic, cultural, and low-cost control steps using locally accessible remedies in Pakistan.",
    },
    chemicalControl: {
      type: "object",
      properties: {
        isNeeded: {
          type: "boolean",
          description: "Whether chemical intervention is warranted based on severity.",
        },
        recommendationSummary: {
          type: "string",
          description: "Short overview of when to escalate to chemical treatment.",
        },
        steps: {
          type: "array",
          items: { type: "string" },
          description: "3 to 4 practical chemical control steps referencing active ingredients registered in Pakistan (with per-acre dosage caution).",
        },
        ppeAndSafetyNote: {
          type: "string",
          description: "Explicit personal protective equipment (PPE), wind timing, and pre-harvest interval safety warning.",
        },
      },
      required: ["isNeeded", "recommendationSummary", "steps", "ppeAndSafetyNote"],
    },
    weatherAndPrevention: {
      type: "array",
      items: { type: "string" },
      description: "4 to 5 province-specific irrigation, humidity, wind, drainage, and resistant variety prevention measures for Pakistan.",
    },
    estimatedRecoveryWindow: {
      type: "string",
      description: "Concise recovery estimate such as '7-14 days with prompt intervention'.",
    },
  },
  required: [
    "diseaseName",
    "scientificName",
    "confidenceScore",
    "severity",
    "executiveSummary",
    "likelyCause",
    "organicSteps",
    "chemicalControl",
    "weatherAndPrevention",
    "estimatedRecoveryWindow",
  ],
};

const ADVISORY_SCHEMA = {
  type: "object",
  properties: {
    planTitle: {
      type: "string",
      description: "Descriptive title for this regional crop nutrition and season plan.",
    },
    seasonContext: {
      type: "string",
      description: "Short agronomic summary of soil, crop stage, and regional climate considerations in Pakistan.",
    },
    immediateNext7Days: {
      type: "object",
      properties: {
        headline: { type: "string" },
        actions: { type: "array", items: { type: "string" } },
      },
      required: ["headline", "actions"],
    },
    next30Days: {
      type: "object",
      properties: {
        headline: { type: "string" },
        actions: { type: "array", items: { type: "string" } },
      },
      required: ["headline", "actions"],
    },
    weatherWatchpoints: {
      type: "object",
      properties: {
        headline: { type: "string" },
        watchpoints: { type: "array", items: { type: "string" } },
      },
      required: ["headline", "watchpoints"],
    },
    nutrientChecklist: {
      type: "array",
      items: {
        type: "object",
        properties: {
          id: { type: "string" },
          nutrientName: { type: "string", description: "Fertilizer or micronutrient name (e.g. Urea, DAP, SOP, Zinc Sulfate, Boron)." },
          dosagePerAcre: { type: "string", description: "Practical per-acre dosage in bags or kg/g (e.g. '1 bag (50 kg) / acre')." },
          timingAndMethod: { type: "string", description: "Application timing and method (e.g. 'Broadcast before first irrigation' or 'Foliar spray at 1%')." },
          purpose: { type: "string", description: "Short agronomic benefit for the current growth stage." },
        },
        required: ["id", "nutrientName", "dosagePerAcre", "timingAndMethod", "purpose"],
      },
      description: "5 to 6 practical NPK and micronutrient checklist items tailored to Pakistani farming practices.",
    },
  },
  required: [
    "planTitle",
    "seasonContext",
    "immediateNext7Days",
    "next30Days",
    "weatherWatchpoints",
    "nutrientChecklist",
  ],
};

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "15mb" }));

  // Health check
  app.get("/api/health", (_req, res) => {
    res.json({ ok: true });
  });

  // Multimodal Crop Disease Diagnosis Endpoint
  app.post("/api/diagnose", async (req, res) => {
    try {
      const body = req.body as DiagnoseRequestBody;
      const province = String(body.province || "").trim();
      const district = String(body.district || "").trim();
      const crop = String(body.crop || "").trim();
      const growthStage = String(body.growthStage || "").trim();
      const symptoms = String(body.symptoms || "").trim();
      const language = body.language && LANGUAGE_INSTRUCTIONS[body.language] ? body.language : "en";
      const imageBase64 = typeof body.imageBase64 === "string" ? body.imageBase64.trim() : "";
      const imageMimeType = typeof body.imageMimeType === "string" ? body.imageMimeType.trim() : "image/jpeg";

      if (!province || !crop || !growthStage) {
        return res.status(400).json({
          error: "Province, crop, and growth stage are required for diagnosis.",
        });
      }

      if (!imageBase64 && !symptoms) {
        return res.status(400).json({
          error: "Please upload a crop leaf photograph or describe the observed symptoms.",
        });
      }

      const allowedMimes = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
      if (imageBase64 && !allowedMimes.includes(imageMimeType.toLowerCase())) {
        return res.status(400).json({
          error: "Unsupported image format. Please use JPG, PNG, or WebP.",
        });
      }

      const systemInstruction = [
        "You are KisaanSathi AI, a senior Pakistani plant pathologist and extension agronomist with deep expertise in Punjab, Khyber Pakhtunkhwa (KP), Sindh, Balochistan, and Gilgit-Baltistan / AJK agro-ecological zones.",
        "Analyze the submitted crop photograph (if provided) and field symptom notes carefully.",
        "Identify the most likely disease, pest pressure, physiological stress, or nutrient deficiency with realistic confidence.",
        "If the image shows a healthy plant or insufficient evidence, state that honestly and keep severity Low.",
        "Tailor organic remedies to locally available materials in Pakistan (e.g. neem kernel extract, buttermilk/lassi, wood ash, sulfur, yellow sticky traps, resistant PARC/AARI varieties).",
        "When chemical control is warranted, cite registered active ingredients (e.g. Propiconazole, Tebuconazole, Mancozeb, Azoxystrobin, Pyriproxyfen, Diafenthiuron) rather than risky banned compounds, always emphasize verifying exact label dosage with local Agriculture Extension Department officers, and include clear PPE and pre-harvest interval guidance.",
        "Keep severity strictly one of: Low, Medium, High, Critical (always in English for the enum field).",
        LANGUAGE_INSTRUCTIONS[language],
      ].join(" ");

      const promptText = [
        `Field Assessment Input:`,
        `- Province / Region: ${province}`,
        district ? `- District / Agro-Zone: ${district}` : null,
        `- Crop: ${crop}`,
        `- Growth Stage: ${growthStage}`,
        symptoms ? `- Farmer Symptom Notes: ${symptoms}` : "- Farmer Symptom Notes: (None provided — rely primarily on visual leaf inspection)",
        imageBase64
          ? "- Photo Attached: Yes. Inspect leaf lesions, pustules, chlorosis, honeydew, curling, or pests closely."
          : "- Photo Attached: No. Provide careful symptom-based provisional diagnosis and note confidence appropriately.",
        "",
        "Produce a structured JSON diagnostic report following the exact schema.",
      ]
        .filter(Boolean)
        .join("\n");

      const inputPayload = imageBase64
        ? [
            {
              type: "image" as const,
              mime_type: imageMimeType === "image/jpg" ? "image/jpeg" : imageMimeType,
              data: imageBase64,
            },
            {
              type: "text" as const,
              text: promptText,
            },
          ]
        : promptText;

      const interaction = await ai.interactions.create({
        model: MODEL_ID,
        input: inputPayload,
        system_instruction: systemInstruction,
        store: false,
        generation_config: {
          thinking_level: "low",
        },
        response_format: {
          type: "text",
          mime_type: "application/json",
          schema: DIAGNOSIS_SCHEMA,
        },
      });

      const rawText = interaction.output_text?.trim();
      if (!rawText) {
        return res.status(502).json({
          error: "AI returned an empty response. Please try running the diagnostic again.",
        });
      }

      const parsed = JSON.parse(rawText);
      // Clamp confidence score safely
      const confidence = Math.max(0, Math.min(100, Math.round(Number(parsed.confidenceScore) || 75)));
      const validSeverities = ["Low", "Medium", "High", "Critical"];
      const severity = validSeverities.includes(parsed.severity) ? parsed.severity : "Medium";

      return res.json({
        diagnosis: {
          ...parsed,
          confidenceScore: confidence,
          severity,
        },
      });
    } catch (err) {
      console.error("[/api/diagnose] Error:", err);
      const friendly = getFriendlyApiError(err);
      return res.status(friendly.status).json({ error: friendly.message });
    }
  });

  // Fertilizer & Season Planner Advisory Endpoint
  app.post("/api/advisory", async (req, res) => {
    try {
      const body = req.body as AdvisoryRequestBody;
      const province = String(body.province || "").trim();
      const crop = String(body.crop || "").trim();
      const growthStage = String(body.growthStage || "").trim();
      const soilType = String(body.soilType || "").trim();
      const language = body.language && LANGUAGE_INSTRUCTIONS[body.language] ? body.language : "en";

      if (!province || !crop || !growthStage || !soilType) {
        return res.status(400).json({
          error: "Province, crop, growth stage, and soil type are required.",
        });
      }

      const systemInstruction = [
        "You are KisaanSathi AI, an expert Pakistani soil scientist and crop nutrition advisor familiar with PARC, AARI Faisalabad, and provincial agriculture extension fertilizer guidelines.",
        "Generate a practical, field-ready 3-stage seasonal advisory (Immediate Next 7 Days, Next 30 Days, Key Weather Watchpoints) plus a concrete per-acre NPK and micronutrient checklist.",
        "Reflect Pakistani soil characteristics (commonly alkaline calcareous soils, zinc/boron deficiencies, canal/tubewell irrigation cycles, 50kg bag units for Urea/DAP/SOP/NP).",
        "Avoid vague platitudes; give actionable dosages, irrigation timings, and weather risks specific to the selected Pakistani province.",
        LANGUAGE_INSTRUCTIONS[language],
      ].join(" ");

      const promptText = [
        "Generate a structured Fertilizer & Season Advisory Plan for:",
        `- Province / Region: ${province}`,
        `- Crop: ${crop}`,
        `- Current Growth Stage: ${growthStage}`,
        `- Soil Type: ${soilType}`,
        "",
        "Return strict JSON matching the provided schema.",
      ].join("\n");

      const interaction = await ai.interactions.create({
        model: MODEL_ID,
        input: promptText,
        system_instruction: systemInstruction,
        store: false,
        generation_config: {
          thinking_level: "low",
        },
        response_format: {
          type: "text",
          mime_type: "application/json",
          schema: ADVISORY_SCHEMA,
        },
      });

      const rawText = interaction.output_text?.trim();
      if (!rawText) {
        return res.status(502).json({
          error: "AI returned an empty advisory. Please try again.",
        });
      }

      const parsed = JSON.parse(rawText);
      return res.json({ advisory: parsed });
    } catch (err) {
      console.error("[/api/advisory] Error:", err);
      const friendly = getFriendlyApiError(err);
      return res.status(friendly.status).json({ error: friendly.message });
    }
  });

  // Context-Aware Follow-Up Q&A Endpoint ("Ask About This Scan")
  app.post("/api/followup", async (req, res) => {
    try {
      const body = req.body as FollowUpRequestBody;
      const question = String(body.question || "").trim();
      const language =
        body.language && LANGUAGE_INSTRUCTIONS[body.language] ? body.language : "en";
      const ctx = body.context;

      if (!question || question.length > 800) {
        return res.status(400).json({
          error: "Please enter a concise follow-up question (under 800 characters).",
        });
      }

      if (!ctx || !ctx.crop || !ctx.province || !ctx.diseaseName) {
        return res.status(400).json({
          error: "Scan diagnosis context is required to answer follow-up questions.",
        });
      }

      const safeHistory: FollowUpMessage[] = Array.isArray(body.history)
        ? body.history
            .filter(
              (m): m is FollowUpMessage =>
                Boolean(m) &&
                (m.role === "user" || m.role === "assistant") &&
                typeof m.text === "string" &&
                m.text.trim().length > 0
            )
            .slice(-6)
            .map((m) => ({
              role: m.role,
              text: m.text.trim().slice(0, 600),
            }))
        : [];

      const systemInstruction = [
        "You are KisaanSathi AI, a practical Pakistani field agronomist answering a farmer's follow-up question about a specific crop diagnosis.",
        "Keep answers concise (3 to 5 crisp sentences or short bullet points), direct, and actionable for Pakistan's agricultural market (mention local units like per acre / kanal, PKR ballpark context if asked about cheaper options, safe morning/evening spray windows, and locally available inputs).",
        "Never recommend banned pesticides; remind the farmer to confirm chemical label rates with local Agriculture Extension staff when relevant.",
        "Do not use markdown headings or walls of text; keep formatting clean and easy to read on mobile.",
        LANGUAGE_INSTRUCTIONS[language],
      ].join(" ");

      const contextBlock = [
        "ACTIVE CROP DIAGNOSIS CONTEXT:",
        `- Crop: ${String(ctx.crop).trim()}`,
        ctx.growthStage ? `- Growth Stage: ${String(ctx.growthStage).trim()}` : null,
        `- Region / Province: ${String(ctx.province).trim()}${
          ctx.district ? ` (${String(ctx.district).trim()})` : ""
        }`,
        `- Identified Issue: ${String(ctx.diseaseName).trim()}${
          ctx.scientificName ? ` (${String(ctx.scientificName).trim()})` : ""
        }`,
        `- Severity: ${String(ctx.severity || "Medium").trim()}`,
        ctx.executiveSummary
          ? `- Summary: ${String(ctx.executiveSummary).trim().slice(0, 400)}`
          : null,
        Array.isArray(ctx.organicSteps) && ctx.organicSteps.length > 0
          ? `- Recommended Organic Steps: ${ctx.organicSteps
              .slice(0, 3)
              .map((s) => String(s).trim())
              .join(" | ")}`
          : null,
        ctx.chemicalSummary
          ? `- Chemical Guidance: ${String(ctx.chemicalSummary).trim().slice(0, 300)}`
          : null,
      ]
        .filter(Boolean)
        .join("\n");

      const conversationBlock =
        safeHistory.length > 0
          ? [
              "",
              "RECENT FOLLOW-UP EXCHANGE:",
              ...safeHistory.map(
                (msg) => `${msg.role === "user" ? "Farmer" : "Agronomist"}: ${msg.text}`
              ),
            ].join("\n")
          : "";

      const promptText = [
        contextBlock,
        conversationBlock,
        "",
        `FARMER'S NEW FOLLOW-UP QUESTION:`,
        question,
      ]
        .filter(Boolean)
        .join("\n");

      const interaction = await ai.interactions.create({
        model: MODEL_ID,
        input: promptText,
        system_instruction: systemInstruction,
        store: false,
        generation_config: {
          thinking_level: "low",
        },
      });

      const reply = interaction.output_text?.trim();
      if (!reply) {
        return res.status(502).json({
          error: "AI could not generate a follow-up answer right now. Please try again.",
        });
      }

      return res.json({ reply });
    } catch (err) {
      console.error("[/api/followup] Error:", err);
      const friendly = getFriendlyApiError(err);
      return res.status(friendly.status).json({ error: friendly.message });
    }
  });

  // General Pakistani Agronomist Chatbot Endpoint ("KisaanSathi AI Chatbot")
  app.post("/api/chat", async (req, res) => {
    try {
      const body = req.body as ChatRequestBody;
      const message = String(body.message || "").trim();
      const province = String(body.province || "Punjab").trim().slice(0, 80);
      const language =
        body.language && LANGUAGE_INSTRUCTIONS[body.language] ? body.language : "en";

      if (!message || message.length > 1000) {
        return res.status(400).json({
          error: "Please enter a concise question (under 1000 characters).",
        });
      }

      const safeHistory: FollowUpMessage[] = Array.isArray(body.history)
        ? body.history
            .filter(
              (m): m is FollowUpMessage =>
                Boolean(m) &&
                (m.role === "user" || m.role === "assistant") &&
                typeof m.text === "string" &&
                m.text.trim().length > 0
            )
            .slice(-10)
            .map((m) => ({
              role: m.role,
              text: m.text.trim().slice(0, 700),
            }))
        : [];

      const systemInstruction = [
        "You are KisaanSathi AI, a friendly, practical senior agronomist and plant doctor built for farmers across Pakistan (Punjab, KP, Sindh, Balochistan, and Gilgit-Baltistan / AJK).",
        `The farmer's currently selected region is ${province}. Tailor climate, soil, irrigation, and pest advice accordingly unless they specify another region.`,
        "Provide clear, structured, actionable answers (3 to 6 concise sentences or short bullet points) using Pakistani farming units (per acre, kanal, 50kg Urea/DAP/SOP bags, PKR ballpark guidance where helpful).",
        "Cover crop diseases, organic low-cost remedies (neem oil, buttermilk/lassi, yellow sticky traps, resistant PARC/AARI varieties), safe registered chemical active ingredients when needed, frost protection, and seasonal fertilizer timing.",
        "Always note PPE and local Agriculture Extension verification when mentioning chemical sprays. Never use heavy markdown headings; keep messages crisp and scannable.",
        LANGUAGE_INSTRUCTIONS[language],
      ].join(" ");

      const promptParts: string[] = [];
      if (safeHistory.length > 0) {
        promptParts.push(
          "CONVERSATION SO FAR:",
          ...safeHistory.map(
            (msg) => `${msg.role === "user" ? "Farmer" : "KisaanSathi AI"}: ${msg.text}`
          ),
          ""
        );
      }
      promptParts.push(`FARMER QUESTION (${province}):`, message);

      const interaction = await ai.interactions.create({
        model: MODEL_ID,
        input: promptParts.join("\n"),
        system_instruction: systemInstruction,
        store: false,
        generation_config: {
          thinking_level: "low",
        },
      });

      const reply = interaction.output_text?.trim();
      if (!reply) {
        return res.status(502).json({
          error: "KisaanSathi AI returned an empty answer. Please try again.",
        });
      }

      return res.json({ reply });
    } catch (err) {
      console.error("[/api/chat] Error:", err);
      const friendly = getFriendlyApiError(err);
      return res.status(friendly.status).json({ error: friendly.message });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`KisaanSathi AI server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
