import { google } from "googleapis";

function normalizePrivateKey(rawKey: string): string {
  let key = rawKey.trim();

  // Strip surrounding single or double quotes if copied directly from .env / JSON
  if (
    (key.startsWith('"') && key.endsWith('"')) ||
    (key.startsWith("'") && key.endsWith("'"))
  ) {
    key = key.slice(1, -1);
  }

  // Convert literal \n sequences and Windows CRLF into real PEM newlines
  return key.replace(/\\n/g, "\n").replace(/\r\n/g, "\n").trim();
}

function getSheetsClient() {
  const spreadsheetId = process.env.GOOGLE_SHEETS_SPREADSHEET_ID?.trim();
  const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL?.trim();
  const rawPrivateKey = process.env.GOOGLE_PRIVATE_KEY;

  if (!spreadsheetId || !clientEmail || !rawPrivateKey) {
    throw new Error(
      "Missing Google Sheets environment variables (GOOGLE_SHEETS_SPREADSHEET_ID, GOOGLE_SERVICE_ACCOUNT_EMAIL, GOOGLE_PRIVATE_KEY)."
    );
  }

  const privateKey = normalizePrivateKey(rawPrivateKey);

  const auth = new google.auth.JWT({
    email: clientEmail,
    key: privateKey,
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });

  return {
    sheets: google.sheets({ version: "v4", auth }),
    spreadsheetId,
  };
}

export async function appendRowToSheet(
  tabName: string,
  values: (string | number)[]
) {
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

export async function getSheetRows(tabName: string): Promise<string[][]> {
  const { sheets, spreadsheetId } = getSheetsClient();
  const res = await sheets.spreadsheets.values.get({
    spreadsheetId,
    range: `${tabName}!A:Z`,
  });
  return (res.data.values as string[][]) || [];
}

export async function updateRegistrationPaymentStatus(
  paymentReference: string,
  newStatus: string
): Promise<boolean> {
  const { sheets, spreadsheetId } = getSheetsClient();
  const rows = await getSheetRows("Registrations");

  for (let i = 1; i < rows.length; i++) {
    const row = rows[i];
    if (row[13]?.trim() === paymentReference) {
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