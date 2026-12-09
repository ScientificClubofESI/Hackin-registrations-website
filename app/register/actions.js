"use server";

import { getMongoClient } from "@/lib/mongodb";
import { appendRegistrationToSheets } from "@/lib/google-sheets";
import { REGISTRATIONS_CLOSED } from "@/lib/registration-status";

const PARTICIPANT_ROLES = new Set([
  "Participant only",
  "Organizer & Participant",
]);
const ORGANIZER_ROLES = new Set([
  "Organizer only",
  "Organizer & Participant",
]);

function clean(value) {
  return typeof value === "string" ? value.trim() : "";
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Validates and persists a registration submission to MongoDB and Google Sheets.
 */
export async function submitRegistration(formData) {
  if (REGISTRATIONS_CLOSED) {
    return {
      ok: false,
      error: "Registrations are currently closed.",
    };
  }

  const firstName = clean(formData?.firstName);
  const lastName = clean(formData?.lastName);
  const email = clean(formData?.email).toLowerCase();
  const phone = clean(formData?.phone);
  const university = clean(formData?.university);
  const studyYear = clean(formData?.studyYear);
  const resident = clean(formData?.resident);
  const role = clean(formData?.role);
  const motivation = clean(formData?.motivation);
  const isParticipant = PARTICIPANT_ROLES.has(role) ? "yes" : "no";
  const isOrganizer = ORGANIZER_ROLES.has(role) ? "yes" : "no";
  const level = isParticipant === "yes" ? clean(formData?.level) : "";
  const skills = isParticipant === "yes" ? clean(formData?.skills) : "";
  const teamUp = isParticipant === "yes" ? clean(formData?.teamUp) : "";
  const teammates =
    isParticipant === "yes" && teamUp === "yes"
      ? clean(formData?.teammates)
      : "";
  const extra = clean(formData?.extra);

  if (
    !firstName ||
    !lastName ||
    !email ||
    !phone ||
    !university ||
    !studyYear ||
    !resident ||
    !role ||
    (isParticipant === "yes" &&
      (!level || !skills || !teamUp || (teamUp === "yes" && !teammates)))
  ) {
    return {
      ok: false,
      error: "Please fill in all required fields before submitting.",
    };
  }

  const createdAt = new Date().toISOString();
  const record = {
    firstName,
    lastName,
    email,
    phone,
    university,
    studyYear,
    resident,
    role,
    isParticipant,
    isOrganizer,
    motivation,
    level,
    skills,
    teamUp,
    teammates,
    extra,
    createdAt,
  };

  try {
    const client = await getMongoClient();
    const dbName = process.env.MONGODB_DB || "hackin";
    const collectionName = process.env.MONGODB_COLLECTION || "registrations";
    const collection = client.db(dbName).collection(collectionName);

    const existing = await collection.findOne({
      email: { $regex: new RegExp(`^${escapeRegex(email)}$`, "i") },
    });
    if (existing) {
      return {
        ok: false,
        error: "This email is already registered.",
      };
    }

    await collection.insertOne(record);
  } catch (err) {
    console.error("MongoDB insert failed:", err);
    return {
      ok: false,
      error: "Could not save your registration. Please try again.",
    };
  }

  try {
    const sheetsResult = await appendRegistrationToSheets(record);
    if (sheetsResult.skipped) {
      console.warn(sheetsResult.reason);
    }
  } catch (err) {
    console.error("Google Sheets append failed:", err);
    // MongoDB already succeeded; report error or still succeed?
    // Returning an error lets the user know sheets sync failed if configured,
    // or we can surface a clear message.
    return {
      ok: false,
      error:
        "Saved to database, but failed to update Google Sheets. Check server logs.",
    };
  }

  return { ok: true };
}
