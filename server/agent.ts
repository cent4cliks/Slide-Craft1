import { OpenAI } from "openai";
import { storage } from "./storage";
import { spawn } from "child_process";
import path from "path";
import fs from "fs";

// Initialize OpenAI client - Replit AI integration handles auth
const openai = new OpenAI({
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
});

// Prompt IR and Agent definitions
interface AgentContext {
  role: string;
  objective: string;
  constraints: string[];
}

const PPTX_AGENT_CONTEXT: AgentContext = {
  role: "Senior AI systems engineer and software architect specializing in autonomous agents, LangGraph, and document generation systems.",
  objective: "Design and implement a production-grade PPTX Generator Agent that accepts a client’s topic and automatically produces a professional, executive-ready PowerPoint (.pptx) presentation.",
  constraints: [
    "The PPTX file must be generated only using Python (python-pptx)",
    "The LLM must output structured JSON for slide data, not raw PowerPoint",
    "Slides must follow professional consulting-grade standards",
    "Each slide must contain a single clear message",
    "No more than 5 bullets per slide",
    "No more than 12 words per bullet",
    "The system must support speaker notes",
    "No marketing fluff or casual language"
  ]
};

async function planPresentation(topic: string, slideCount: number = 5, attachmentContent?: string): Promise<any> {
  let contextInfo = "";
  if (attachmentContent) {
    contextInfo = `\n\nADDITIONAL CONTEXT FROM UPLOADED DOCUMENT:\n${attachmentContent.substring(0, 5000)}\n`;
  }

  const systemPrompt = `
${PPTX_AGENT_CONTEXT.role}

OBJECTIVE:
${PPTX_AGENT_CONTEXT.objective}

CONSTRAINTS:
${PPTX_AGENT_CONTEXT.constraints.map(c => `- ${c}`).join('\n')}

TASK:
Create a slide outline for a presentation on: "${topic}".
Generate exactly ${slideCount} slides total (including title and closing slides).
Output a JSON object with a 'slides' array.
Each slide must have:
- title: string
- layout: "title" | "content" | "section"
- content: array of strings (bullet points) - Max 5 items, max 12 words each.
- notes: string (speaker notes)

Ensure the first slide is a Title slide and the last is a Thank You/Summary slide.${contextInfo}
  `;

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: `Generate presentation structure for topic: ${topic}. Current timestamp: ${new Date().toISOString()}` }
      ],
      response_format: { type: "json_object" },
      temperature: 0.7
    });

  const content = response.choices[0].message.content;
  if (!content) throw new Error("No content generated");
  
  return JSON.parse(content);
}

async function generatePythonPPTX(slideJson: any, outputFilename: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const scriptPath = path.join(process.cwd(), "server", "generator.py");
    const generatedDir = path.join(process.cwd(), "generated");
    
    // Ensure generated directory exists
    if (!fs.existsSync(generatedDir)) {
      fs.mkdirSync(generatedDir, { recursive: true });
    }

    const outputPath = path.join(generatedDir, outputFilename);
    const jsonData = JSON.stringify({ ...slideJson, outputPath });

    const pythonProcess = spawn("python3", [scriptPath]);

    let errorData = "";

    pythonProcess.stdin.write(jsonData);
    pythonProcess.stdin.end();

    pythonProcess.stderr.on("data", (data) => {
      errorData += data.toString();
    });

    pythonProcess.on("close", (code) => {
      if (code === 0) {
        resolve(outputPath);
      } else {
        reject(new Error(`Python script failed with code ${code}: ${errorData}`));
      }
    });
  });
}

async function readAttachmentContent(attachmentPath?: string): Promise<string | undefined> {
  if (!attachmentPath) return undefined;
  
  try {
    const fullPath = path.join(process.cwd(), attachmentPath.replace(/^\//, ''));
    if (!fs.existsSync(fullPath)) return undefined;
    
    const ext = path.extname(fullPath).toLowerCase();
    
    if (ext === '.txt') {
      return fs.readFileSync(fullPath, 'utf-8');
    }
    
    // For other file types, we just note what was uploaded
    // Full parsing would require additional libraries
    return `[Document uploaded: ${path.basename(fullPath)}]`;
  } catch (err) {
    console.error("Error reading attachment:", err);
    return undefined;
  }
}

export async function generatePresentation(
  id: number, 
  topic: string, 
  backgroundColor?: string,
  slideCount: number = 5,
  templateId?: string,
  attachmentPath?: string
) {
  try {
    await storage.updatePresentationStatus(id, "planning");
    
    // Read attachment content if provided
    const attachmentContent = await readAttachmentContent(attachmentPath);
    
    // 1. Plan and Generate Content (Simplified Agent Loop)
    const structure = await planPresentation(topic, slideCount, attachmentContent);
    await storage.updatePresentationStructure(id, structure);

    // 2. Generate PPTX File
    await storage.updatePresentationStatus(id, "generating_file");
    const filename = `presentation_${id}.pptx`;
    
    // Add background color and template to structure for Python generator
    const structureWithOptions = { 
      ...structure, 
      backgroundColor: backgroundColor || "#1e3a8a",
      templateId: templateId || "default"
    };
    await generatePythonPPTX(structureWithOptions, filename);

    // 3. Complete
    // Use relative path for serving
    await storage.updatePresentationStatus(id, "completed", `/generated/${filename}`);
    
  } catch (error) {
    console.error(`Generation failed for ID ${id}:`, error);
    await storage.updatePresentationStatus(id, "failed");
  }
}
