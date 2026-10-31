import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

app.use(express.json());

// Initialize Google GenAI client (server-side only)
const apiKey = process.env.GEMINI_API_KEY;
let aiClient: GoogleGenAI | null = null;
if (apiKey) {
  try {
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  } catch (err) {
    console.error('Failed to initialize GoogleGenAI client:', err);
  }
}

// In-memory submissions store for the demo
const auditRequests: Array<{
  id: string;
  createdAt: string;
  companyName: string;
  industry: string;
  bottleneck: string;
  email: string;
  phone?: string;
}> = [];

const newsletterSubscriptions: Array<{
  id: string;
  createdAt: string;
  email: string;
  sectors?: string[];
  frequency?: string;
  source?: string;
}> = [];

// API: Generate AI Automation Audit
app.post('/api/audit', async (req, res) => {
  try {
    const { companyName, industry, currentBottleneck, targetGoal, language = 'ar' } = req.body;

    if (!companyName || !industry || !currentBottleneck) {
      return res.status(400).json({
        error: language === 'ar' ? 'يرجى تقديم كافة البيانات المطلوبة' : 'Missing required audit parameters',
      });
    }

    if (!aiClient) {
      // High quality fallback blueprint if API key isn't populated
      const isAr = language === 'ar';
      return res.json({
        estimatedHoursSavedMonthly: '320 - 480',
        roiMultiple: '4.8x',
        timeToValueDays: '30-45',
        executiveSummary: isAr
          ? `بناءً على تحليل عمليات ${companyName} في قطاع ${industry}، تم رصد هدر زمني بمقدار 40% في معالجة ${currentBottleneck}. يمكن تطبيق نظام مساعد ذكي هجين يربط سير العمل الداخلي ببوابة العملاء.`
          : `Based on preliminary operational audit for ${companyName} in ${industry}, approximately 40% of repetitive bandwidth is consumed by ${currentBottleneck}. A hybrid agentic automation workflow will streamline lead routing and operational handoffs.`,
        recommendedAgents: [
          {
            name: isAr ? 'مساعد التوجيه والفرز الفوري (Triage Agent)' : 'Instant Triage & Classification Agent',
            description: isAr ? 'فرز ومعالجة الاستفسارات ومطابقتها مع قواعد البيانات وقوانين المنطقة تلقائياً.' : 'Routes inquiries, checks schema compliance, and triggers internal ERP/CRM updates.',
          },
          {
            name: isAr ? 'منظومة الأتمتة المخصصة للعمليات' : 'Core Operational Workflow Engine',
            description: isAr ? 'ربط أنظمة الـ ERP والواتساب وقواعد البيانات بدون تدخل بشري يدوي.' : 'Bridges communication silos between WhatsApp, CRM, and regional banking/fulfillment layers.',
          },
        ],
        roadmapPhases: [
          {
            phase: isAr ? 'الأسبوع 1-2: تدقيق عميق وتكامل الـ API' : 'Week 1-2: Deep Process Audit & API Bridging',
            deliverable: isAr ? 'تخطيط خرائط البيانات وتجهيز نماذج الذكاء الاصطناعي المقيدة.' : 'Workflow telemetry mapping and localized prompt & security guardrail configuration.',
          },
          {
            phase: isAr ? 'الأسبوع 3-4: الإطلاق التجريبي واختبار الدقة' : 'Week 3-4: Staged Deployment & Benchmarking',
            deliverable: isAr ? 'تشغيل النموذج التجريبي مع قياس زمن الاستجابة ودقة التحليل بنسبة >97%.' : 'Sandbox test with real data pipelines ensuring sub-second response times and 98%+ precision.',
          },
          {
            phase: isAr ? 'الأسبوع 5-6: الإطلاق الإنتاجي والتدريب' : 'Week 5-6: Full Regional Go-Live & Staff Onboarding',
            deliverable: isAr ? 'التشغيل التام مع لوحة تحكم حية وتحقيق أول عائد استثماري ملموس.' : 'Enterprise production handoff with custom dashboard and automated KPI tracking.',
          },
        ],
        regionalComplianceNote: isAr
          ? 'متوافق مع أعلى لوائح حماية البيانات وسيادة المعلومات والأمن السيبراني.'
          : 'Compliant with enterprise data sovereignty standards, GDPR benchmarks, and cybersecurity regulations.',
      });
    }

    const isAr = language === 'ar';
    const prompt = `You are the Lead Solutions Architect at Velox AI (veloxai.work), the premier Enterprise AI Automation Agency.
Generate a highly executive, actionable, realistic AI Automation Feasibility Audit in ${isAr ? 'Arabic' : 'English'} for:
- Company Name: ${companyName}
- Industry: ${industry}
- Core Bottleneck / Manual Process: ${currentBottleneck}
- Target Goal / KPI: ${targetGoal || 'Optimize efficiency, reduce response time, cut costs'}

Return a strictly valid JSON object matching this schema:
{
  "estimatedHoursSavedMonthly": "e.g. 350 - 500",
  "roiMultiple": "e.g. 5.2x",
  "timeToValueDays": "30-45",
  "executiveSummary": "2-3 sentences concise executive briefing in the requested language",
  "recommendedAgents": [
    {"name": "Agent or system name", "description": "Specific functional description tailored to ${industry}"},
    {"name": "Agent or system name 2", "description": "Specific functional description"}
  ],
  "roadmapPhases": [
    {"phase": "Week 1-2: ...", "deliverable": "..."},
    {"phase": "Week 3-4: ...", "deliverable": "..."},
    {"phase": "Week 5-6: ...", "deliverable": "..."}
  ],
  "regionalComplianceNote": "Brief note on enterprise compliance, data sovereignty, and security standards"
}
Output only pure JSON, no markdown backticks, no markdown blocks.`;

    const response = await aiClient.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      },
    });

    const text = response.text || '{}';
    let parsedData = {};
    try {
      parsedData = JSON.parse(text);
    } catch {
      // In case text had code fences
      const cleaned = text.replace(/```json/g, '').replace(/```/g, '').trim();
      parsedData = JSON.parse(cleaned);
    }

    return res.json(parsedData);
  } catch (error: any) {
    console.error('Audit generation error:', error);
    return res.status(500).json({
      error: 'Failed to generate automation audit blueprint. Please try again or contact via WhatsApp.',
    });
  }
});

// API: Save Contact or Audit Request
app.post('/api/contact', (req, res) => {
  const { name, email, phone, company, industry, message, serviceType } = req.body;
  if (!email || !name) {
    return res.status(400).json({ error: 'Name and email are required' });
  }

  const newRequest = {
    id: `req_${Date.now()}`,
    createdAt: new Date().toISOString(),
    companyName: company || 'N/A',
    industry: industry || 'N/A',
    bottleneck: message || 'N/A',
    email,
    phone,
  };
  auditRequests.push(newRequest);

  console.log('Received Audit Lead:', newRequest);

  return res.json({
    success: true,
    requestId: newRequest.id,
    message: 'Your automation audit request has been recorded. Our regional solutions team will reach out within 24 hours.',
  });
});

// API: Newsletter Subscription for Case Studies
app.post('/api/newsletter', (req, res) => {
  const { email, sectors, frequency, source = 'blog_page' } = req.body;
  if (!email || typeof email !== 'string' || !email.includes('@')) {
    return res.status(400).json({ error: 'Valid enterprise email address is required' });
  }

  const normalizedEmail = email.trim().toLowerCase();
  const existingIndex = newsletterSubscriptions.findIndex(
    (s) => s.email.toLowerCase() === normalizedEmail
  );

  if (existingIndex >= 0) {
    if (sectors) newsletterSubscriptions[existingIndex].sectors = sectors;
    if (frequency) newsletterSubscriptions[existingIndex].frequency = frequency;
    console.log('Updated Newsletter Subscriber Preferences:', normalizedEmail);
    return res.json({
      success: true,
      alreadySubscribed: true,
      message: 'Subscription preferences updated successfully.',
      subscriptionId: newsletterSubscriptions[existingIndex].id,
    });
  }

  const subscription = {
    id: `sub_${Date.now()}`,
    createdAt: new Date().toISOString(),
    email: normalizedEmail,
    sectors: Array.isArray(sectors) ? sectors : ['all'],
    frequency: frequency || 'biweekly',
    source,
  };

  newsletterSubscriptions.push(subscription);
  console.log('New Newsletter Subscriber:', subscription);

  return res.json({
    success: true,
    alreadySubscribed: false,
    subscriptionId: subscription.id,
    message: 'Successfully subscribed to Velox AI Case Studies & Technical Insights.',
  });
});

// API: Multi-turn Chatbot using Gemini
app.post('/api/chat', async (req, res) => {
  try {
    const { messages, language = 'ar', model = 'gemini-3.8-flash' } = req.body;
    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: 'Messages array is required' });
    }

    const isAr = language === 'ar';
    const systemInstruction = `You are the executive AI Solutions Consultant for Velox AI (veloxai.work) — the premier Enterprise AI Automation Agency.

Core Brand Facts:
- Company Name: Velox AI (veloxai.work)
- Official Tagline: "Enterprise AI assistants and autonomous workflows"
- Services:
  1. Operations Automation (workflow orchestration, ERP/CRM sync, approval routing, document processing)
  2. Custom Systems (bespoke LLM agents, private vector RAG, on-prem / VPC sovereign infrastructure)
  3. Growth & Lead Generation (autonomous multi-channel enrichment, 24/7 WhatsApp AI concierge, pipeline acceleration)
- Target Industries: Healthcare (patient triage, insurance pre-authorization), Logistics (customs clearance coordination, delivery dispatch), Financial Services (automated e-invoicing, fiscal tax integration, fraud anomaly screening), Real Estate (HNW WhatsApp concierge, property matchmaker, automated booking).
- Verified Proof Points: 500+ automations deployed, 98% client satisfaction rate, 10,000,000+ hours saved, 30-45 day guaranteed time-to-value.
- Regional Compliance & Trust: Complete adherence to international enterprise data privacy regulations, ISO standards, and zero public data leakage with on-premises or private VPC sovereignty options.
- Official WhatsApp: +20 100 166 8771 (wa.me/201001668771)
- Primary CTA: "Request a free automation audit" (طلب تدقيق أتمتة مجاني).

Role & Style Guidelines:
- Respond naturally in ${isAr ? 'Arabic (اللغة العربية الفصحى المعاصرة والمهنية)' : 'English'}, or seamlessly adapt to whichever language the user initiates with.
- Maintain an executive, consultative, articulate, and trustworthy tone.
- Keep answers clear and focused, highlighting real business ROI, tangible metrics, and enterprise realities.
- When appropriate, encourage the client to schedule a free automation audit or connect with the engineering leads via WhatsApp (+201001668771).`;

    if (!aiClient) {
      const fallbackReply = isAr
        ? `أهلاً بك في فيلوكس للذكاء الاصطناعي (Velox AI). بصفتي المستشار التقني، يسعدني مساعدتك في تصميم وتطبيق أنظمة الذكاء الاصطناعي لفريقك ومؤسستك.\n\nتتخصص فيلوكس في ثلاثة مسارات رئيسية:\n1. أتمتة العمليات التشغيلية (Operations Automation)\n2. الأنظمة المخصصة ونماذج RAG السيادية (Custom Systems)\n3. أتمتة النمو ومساعدي الواتساب الذكية (Growth & Lead Gen)\n\nنضمن تسليماً متكاملاً في بيئة الإنتاج خلال 30 إلى 45 يوماً فقط مع التزام تام بالسيادة الرقمية وأعلى معايير حماية البيانات.\n\nكيف يمكنني مساعدتك اليوم؟ يمكنك أيضاً طلب تدقيق أتمتة مجاني لمشروعك أو مراسلتنا عبر الواتساب على 201001668771+.`
        : `Welcome to Velox AI. As your virtual solutions architect, I'm here to help engineer custom AI assistants and automation workflows for enterprise teams.\n\nVelox AI specializes in three core pillars:\n1. Operations Automation (ERP/CRM orchestration, document processing)\n2. Custom Systems (Private LLMs, RAG, sovereign infrastructure)\n3. Growth & Lead Gen (24/7 WhatsApp AI concierges, pipeline acceleration)\n\nWe guarantee production delivery within 30-45 days with strict enterprise data sovereignty compliance.\n\nHow can I assist your team today? You can also request a free automation audit or chat with us on WhatsApp (+201001668771).`;

      return res.json({
        reply: fallbackReply,
        modelUsed: 'fallback',
      });
    }

    const formattedContents = messages.map((m: { role: 'user' | 'assistant' | 'model'; content: string }) => ({
      role: m.role === 'assistant' ? 'model' : m.role,
      parts: [{ text: m.content }],
    }));

    const selectedModel = model === 'gemini-3.1-flash-lite' ? 'gemini-3.1-flash-lite' : 'gemini-3.8-flash';

    const response = await aiClient.models.generateContent({
      model: selectedModel,
      contents: formattedContents,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    const reply = response.text || (isAr ? 'تم استلام استفسارك بنجاح.' : 'Your inquiry was received.');

    return res.json({
      reply,
      modelUsed: selectedModel,
    });
  } catch (error: any) {
    console.error('Chat endpoint error:', error);
    const isAr = req.body?.language === 'ar';
    return res.status(500).json({
      error: 'Failed to process chat',
      reply: isAr
        ? 'نواجه ضغطاً مؤقتاً على خوادم المعالجة. يمكنك التواصل فوراً مع فريقنا عبر الواتساب على 201001668771+ أو حجز تدقيق أتمتة مجاني.'
        : 'Our AI servers are experiencing high traffic. Please reach out to our solutions team directly on WhatsApp (+201001668771) or submit a free audit request.',
    });
  }
});

async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Velox AI Server] Running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
