import { google } from "googleapis";

export type SheetTabName =
  | "Registrations"
  | "Payments"
  | "Sprint_Progress"
  | "Corporate_Enquiries";

export interface RegistrationRecord {
  registrationId: string;
  createdAt: string;
  fullName: string;
  email: string;
  whatsapp: string;
  stateOrCountry: string;
  occupation: string;
  organization: string;
  primaryReason: string;
  currentChallenge: string;
  programme: string;
  amountNgn: number;
  paymentStatus: "Pending Payment" | "Paid & Verified" | "Failed";
  paymentReference: string;
}

export interface PaymentRecord {
  paymentReference: string;
  verifiedAt: string;
  registrationId: string;
  email: string;
  amountNgn: number;
  channel: string;
  status: "success" | "failed";
}

export interface CorporateEnquiryRecord {
  enquiryId: string;
  createdAt: string;
  organizationName: string;
  contactPerson: string;
  email: string;
  phone: string;
  focusArea: string;
  teamSizeEstimate: string;
  notes: string;
}

function getSheetsClient() {
  const spreadsheetId = process.env.GOOGLE_SHEETS_SPREADSHEET_ID;
  const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const rawPrivateKey = process.env.GOOGLE_PRIVATE_KEY;

  if (!spreadsheetId || !clientEmail || !rawPrivateKey) {
    throw new Error(
      "Missing Google Sheets environment variables (GOOGLE_SHEETS_SPREADSHEET_ID, GOOGLE_SERVICE_ACCOUNT_EMAIL, GOOGLE_PRIVATE_KEY)."
    );
  }

  const privateKey = rawPrivateKey.replace(/\\n/g, "\n");

  const auth = new google.auth.JWT({
    email: clientEmail,
    key: privateKey,
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });

  const sheets = google.sheets({ version: "v4", auth });
  return { sheets, spreadsheetId };
}

export async function appendRowToSheet(
  tabName: SheetTabName,
  values: (string | number)[]
): Promise<void> {
  const { sheets, spreadsheetId } = getSheetsClient();
  await sheets.spreadsheets.values.append({
    spreadsheetId,
    range: `${tabName}!A:Z`,
    valueInputOption: "USER_ENTERED",
    requestBody: {
      values: [values],
    },
  });
}

export async function getSheetRows(tabName: SheetTabName): Promise<string[][]> {
  const { sheets, spreadsheetId } = getSheetsClient();
  const response = await sheets.spreadsheets.values.get({
    spreadsheetId,
    range: `${tabName}!A:Z`,
  });
  return response.data.values || [];
}

export async function updateRegistrationPaymentStatus(
  paymentReference: string,
  newStatus: "Paid & Verified" | "Failed"
): Promise<boolean> {
  const { sheets, spreadsheetId } = getSheetsClient();
  const rows = await getSheetRows("Registrations");
  if (rows.length <= 1) return false;

  // Column M (index 12) is paymentStatus; Column N (index 13) is paymentReference
  for (let i = 1; i < rows.length; i++) {
    const row = rows[i];
    const rowRef = row[13]?.trim();
    if (rowRef === paymentReference) {
      const sheetRowNumber = i + 1;
      await sheets.spreadsheets.values.update({
        spreadsheetId,
        range: `Registrations!M${sheetRowNumber}`,
        valueInputOption: "USER_ENTERED",
        requestBody: {
          values: [[newStatus]],
        },
      });
      return true;
    }
  }
  return false;
}