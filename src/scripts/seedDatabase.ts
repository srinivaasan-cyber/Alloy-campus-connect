import { writeBatch, collection, getDocs, doc } from "firebase/firestore";
import { db } from "../components/firebase";
import {
  societies,
  events,
  collaborations,
  merch as marketplaceItems,
  sponsorships,
  campaigns,
} from "../data";

async function collectionHasDocs(path: string) {
  const snap = await getDocs(collection(db, path));
  return !snap.empty;
}

async function seedCollection<T extends { id: string }>(
  path: string,
  items: T[]
) {
  if (!items.length) return;

  // eslint-disable-next-line no-console
  console.log(`Seeding ${path}...`);

  const alreadySeeded = await collectionHasDocs(path);
  if (alreadySeeded) {
    // eslint-disable-next-line no-console
    console.log(`ℹ️ ${path} already seeded, skipping.`);
    return;
  }

  const batch = writeBatch(db);
  items.forEach((item) => {
    const ref = doc(db, path, item.id);
    batch.set(ref, item);
  });

  await batch.commit();
  // eslint-disable-next-line no-console
  console.log(`✅ ${path} seeded: ${items.length} docs`);
}

export async function seedDatabase() {
  // eslint-disable-next-line no-console
  console.log("Starting seed...");
  try {
    await seedCollection("societies", societies);
    await seedCollection("events", events);
    await seedCollection("collaborations", collaborations);
    await seedCollection("marketplace", marketplaceItems);
    await seedCollection("sponsorships", sponsorships);
    await seedCollection("campaigns", campaigns);
    // eslint-disable-next-line no-console
    console.log("✅ Seed complete!");
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("❌ Error seeding database", error);
    throw error;
  }
}

// Allow running via direct script execution (e.g. ts-node)
// and still be importable without immediately running.
const nodeProcess = (globalThis as { process?: { argv?: string[] } }).process;
if (import.meta && (import.meta as any).url && nodeProcess) {
  // Only auto-run when executed as a script, not when imported.
  const isMain = (nodeProcess.argv?.[1] || "").includes("seedDatabase");
  if (isMain) {
    // eslint-disable-next-line no-console
    seedDatabase().catch(() => {
      // error already logged in seedDatabase
    });
  }
}