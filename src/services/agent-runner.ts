import prisma from "@/lib/prisma";
import { agents } from "@/services/agents";
import { AgentType } from "@/types";

async function runAllAgents(): Promise<void> {
  console.log("[agent-runner] Starting agent run at", new Date().toISOString());

  const households = await prisma.household.findMany({
    select: { id: true, name: true },
  });

  console.log(`[agent-runner] Found ${households.length} households`);

  let totalAlerts = 0;

  for (const household of households) {
    console.log(
      `[agent-runner] Processing household: ${household.name} (${household.id})`
    );

    for (const [agentType, agentFn] of Object.entries(agents)) {
      try {
        console.log(`[agent-runner]   Running ${agentType}...`);
        const alerts = await agentFn(household.id);

        for (const alert of alerts) {
          await prisma.alert.create({
            data: {
              householdId: household.id,
              type: alert.agentType,
              severity: alert.severity,
              title: alert.title,
              message: alert.message,
            },
          });
          totalAlerts++;
        }

        console.log(
          `[agent-runner]   ${agentType}: ${alerts.length} alert(s) created`
        );
      } catch (error) {
        console.error(
          `[agent-runner]   Error running ${agentType} for household ${household.id}:`,
          error
        );
      }
    }
  }

  console.log(
    `[agent-runner] Completed. Total alerts created: ${totalAlerts}`
  );
}

runAllAgents()
  .then(() => {
    process.exit(0);
  })
  .catch((error) => {
    console.error("[agent-runner] Fatal error:", error);
    process.exit(1);
  });
