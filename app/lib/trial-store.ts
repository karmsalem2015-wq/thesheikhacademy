import { randomBytes } from "node:crypto";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";

export type GenderOption = "Male" | "Female";
export type TrialStatus =
  | "new"
  | "contacted"
  | "scheduled"
  | "attended"
  | "enrolled"
  | "closed";

export type EmailDeliveryState = "sent" | "skipped_unconfigured" | "failed";

export interface TrialRequestInput {
  firstName: string;
  lastName: string;
  studentGender: GenderOption;
  tutorGender: GenderOption;
  email: string;
  countryName: string;
  countryDialCode: string;
  whatsapp: string;
  studentAge: number;
  course: string;
  note: string;
  timezone: string;
}

export interface TrialRequestRecord extends TrialRequestInput {
  id: string;
  reference: string;
  status: TrialStatus;
  createdAt: string;
  emailDelivery: EmailDeliveryState;
  emailError?: string;
}

const DATA_DIR = path.join(process.cwd(), "data");
const STORE_FILE = path.join(DATA_DIR, "trial-requests.json");
const DUPLICATE_WINDOW_MS = 2 * 60 * 1000;

let writeQueue: Promise<void> = Promise.resolve();

function enqueue<T>(task: () => Promise<T>): Promise<T> {
  const next = writeQueue.then(task, task);
  writeQueue = next.then(
    () => undefined,
    () => undefined,
  );
  return next;
}

async function readRecords(): Promise<TrialRequestRecord[]> {
  try {
    const raw = await readFile(STORE_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as TrialRequestRecord[]) : [];
  } catch {
    return [];
  }
}

async function persistRecords(records: TrialRequestRecord[]): Promise<void> {
  await mkdir(DATA_DIR, { recursive: true });
  const tmp = `${STORE_FILE}.${process.pid}.${Date.now()}.tmp`;
  await writeFile(tmp, JSON.stringify(records, null, 2), "utf8");
  await rename(tmp, STORE_FILE);
}

function generateReference(): string {
  const code = randomBytes(3).toString("hex").toUpperCase();
  return `TSA-${code}`;
}

/**
 * Dashboard-ready trial request store.
 * Persists atomically to data/trial-requests.json today; swap the read/write
 * helpers to Supabase when connecting the live team dashboard.
 */
export async function listTrialRequests(): Promise<TrialRequestRecord[]> {
  return readRecords();
}

export async function saveTrialRequest(
  input: TrialRequestInput,
): Promise<{ record: TrialRequestRecord; duplicate: boolean }> {
  return enqueue(async () => {
    const records = await readRecords();
    const now = Date.now();

    const existing = records.find(
      (r) =>
        r.email.toLowerCase() === input.email.toLowerCase() &&
        r.course === input.course &&
        now - Date.parse(r.createdAt) < DUPLICATE_WINDOW_MS,
    );

    if (existing) {
      return { record: existing, duplicate: true };
    }

    const record: TrialRequestRecord = {
      ...input,
      id: randomBytes(8).toString("hex"),
      reference: generateReference(),
      status: "new",
      createdAt: new Date(now).toISOString(),
      emailDelivery: "skipped_unconfigured",
    };

    records.unshift(record);
    await persistRecords(records);
    return { record, duplicate: false };
  });
}

export async function updateTrialEmailDelivery(
  id: string,
  emailDelivery: EmailDeliveryState,
  emailError?: string,
): Promise<void> {
  return enqueue(async () => {
    const records = await readRecords();
    const target = records.find((r) => r.id === id);
    if (!target) return;
    target.emailDelivery = emailDelivery;
    if (emailError) target.emailError = emailError;
    else delete target.emailError;
    await persistRecords(records);
  });
}
