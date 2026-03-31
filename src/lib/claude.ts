import Anthropic from "@anthropic-ai/sdk";
import { TransactionCategory } from "@/types";
import { prisma } from "@/lib/prisma";

let _anthropic: Anthropic | null = null;

function getClient(): Anthropic {
  if (!_anthropic) {
    _anthropic = new Anthropic({
      apiKey: process.env.ANTHROPIC_API_KEY!,
    });
  }
  return _anthropic;
}

interface CategorizationResult {
  category: TransactionCategory;
  subcategory: string;
}

/**
 * Check if any household category rules match this transaction.
 * Returns the assigned category if a rule matches, null otherwise.
 */
async function checkCategoryRules(
  householdId: string,
  merchantName: string,
  description: string
): Promise<string | null> {
  const rules = await prisma.categoryRule.findMany({
    where: { householdId },
  });

  for (const rule of rules) {
    const target = rule.matchField === "merchantName" ? merchantName : description;
    if (!target) continue;

    if (rule.matchType === "exact" && target.toLowerCase() === rule.matchValue.toLowerCase()) {
      return rule.assignCategory;
    }
    if (rule.matchType === "contains" && target.toLowerCase().includes(rule.matchValue.toLowerCase())) {
      return rule.assignCategory;
    }
  }

  return null;
}

export async function categorizeTransaction(
  merchantName: string,
  description: string,
  amount: number,
  householdId?: string
): Promise<CategorizationResult> {
  // Check user-defined rules first
  if (householdId) {
    const ruleCategory = await checkCategoryRules(householdId, merchantName, description);
    if (ruleCategory) {
      return { category: ruleCategory as TransactionCategory, subcategory: "User rule" };
    }
  }

  // Fall back to AI categorization
  const rulesContext = householdId
    ? await prisma.categoryRule.findMany({ where: { householdId }, take: 50 })
    : [];

  const rulesPrompt = rulesContext.length > 0
    ? `\n\nThe household has these custom categorization rules (respect these patterns):\n${rulesContext.map((r) => `- "${r.matchValue}" → ${r.assignCategory}`).join("\n")}`
    : "";

  const message = await getClient().messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 256,
    messages: [
      {
        role: "user",
        content: `Categorize this transaction. Respond with ONLY valid JSON, no other text.

Merchant: ${merchantName}
Description: ${description}
Amount: $${Math.abs(amount).toFixed(2)}

Categories: Food, Transport, Shopping, Entertainment, Bills, Healthcare, Education, Travel, Income, Transfer, Other${rulesPrompt}

Respond in this exact JSON format:
{"category": "<Category>", "subcategory": "<specific subcategory>"}`,
      },
    ],
  });

  const text =
    message.content[0].type === "text" ? message.content[0].text : "";

  try {
    const parsed = JSON.parse(text) as CategorizationResult;
    return parsed;
  } catch {
    return { category: TransactionCategory.Other, subcategory: "Uncategorized" };
  }
}

export async function generateInsight(
  prompt: string,
  data: Record<string, unknown>
): Promise<string> {
  const message = await getClient().messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 1024,
    messages: [
      {
        role: "user",
        content: `You are a warm, encouraging financial advisor for "Talents" — a budgeting app for married couples who manage their money together.

Your tone: friendly, encouraging, never judgmental. Use "you two". Frame challenges as opportunities. Celebrate wins. Keep responses concise (2-4 sentences max). Be actionable and specific.

Context data:
${JSON.stringify(data, null, 2)}

${prompt}`,
      },
    ],
  });

  const text =
    message.content[0].type === "text" ? message.content[0].text : "";
  return text;
}
