import { google } from "googleapis";

/**
 * Appends rows to the matching Google Sheet tabs (`al alia`, `participants`, `organizers`)
 * inside a single Google Spreadsheet.
 */
export async function appendRegistrationToSheets(record) {
  const spreadsheetId = process.env.GOOGLE_SPREADSHEET_ID;
  const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n");

  if (!spreadsheetId || !clientEmail || !privateKey) {
    return {
      skipped: true,
      reason:
        "Google Sheets credentials (GOOGLE_SPREADSHEET_ID, GOOGLE_SERVICE_ACCOUNT_EMAIL, GOOGLE_PRIVATE_KEY) are not configured.",
    };
  }

  const auth = new google.auth.JWT({
    email: clientEmail,
    key: privateKey,
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });

  const sheets = google.sheets({ version: "v4", auth });

  const tabAlAlia = process.env.SHEET_TAB_AL_ALIA || "al alia";
  const tabParticipants = process.env.SHEET_TAB_PARTICIPANTS || "participants";
  const tabOrganizers = process.env.SHEET_TAB_ORGANIZERS || "organizers";

  const targetTabs = [];
  if (record.resident === "yes") {
    targetTabs.push(tabAlAlia);
  }
  if (record.isParticipant === "yes") {
    targetTabs.push(tabParticipants);
  }
  if (record.isOrganizer === "yes") {
    targetTabs.push(tabOrganizers);
  }

  const participantAndOrganizer =
    record.role === "Organizer & Participant" ? "yes" : "no";

  const description = [
    record.skills ? `Skills: ${record.skills}` : "",
    record.motivation ? `Motivation: ${record.motivation}` : "",
    record.extra ? `Extra: ${record.extra}` : "",
  ]
    .filter(Boolean)
    .join(" | ");

  const team =
    record.isParticipant === "yes"
      ? record.teamUp === "yes"
        ? record.teammates
        : "no"
      : "";

  // Columns A:J matching the sheet header:
  // Last Name | First Name | Email Address | Phone Number | University |
  // Study Year | Participant and Organizer | Experience Level | Description | Team
  const row = [
    record.lastName,
    record.firstName,
    record.email,
    record.phone,
    record.university,
    record.studyYear,
    participantAndOrganizer,
    record.level,
    description,
    team,
  ];

  await Promise.all(
    targetTabs.map((tabName) =>
      sheets.spreadsheets.values.append({
        spreadsheetId,
        range: `'${tabName}'!A:J`,
        valueInputOption: "USER_ENTERED",
        requestBody: {
          values: [row],
        },
      })
    )
  );

  return { skipped: false, tabs: targetTabs };
}
