import { NextResponse } from "next/server";
import { getSheetRows, updateRegistrationPaymentStatus } from "@/lib/sheets";

function isAuthorized(request: Request): boolean {
  const configuredPassword = process.env.ADMIN_ACCESS_PASSWORD;
  const providedPassword = request.headers.get("x-admin-password");

  if (!configuredPassword) {
    // Require ADMIN_ACCESS_PASSWORD to be set in production/deployment
    return false;
  }

  return providedPassword === configuredPassword;
}

export async function GET(request: Request) {
  if (!isAuthorized(request)) {
    return NextResponse.json(
      { error: "Unauthorized. Check ADMIN_ACCESS_PASSWORD in .env.local." },
      { status: 401 }
    );
  }

  try {
    const rows = await getSheetRows("Registrations");
    const dataRows = rows.slice(1).map((r, index) => ({
      rowIndex: index + 2,
      registrationId: r[0] || "",
      createdAt: r[1] || "",
      fullName: r[2] || "",
      email: r[3] || "",
      whatsapp: r[4] || "",
      stateOrCountry: r[5] || "",
      occupation: r[6] || "",
      organization: r[7] || "",
      primaryReason: r[8] || "",
      currentChallenge: r[9] || "",
      programme: r[10] || "",
      amountNgn: r[11] || "40000",
      paymentStatus: r[12] || "Pending Payment",
      paymentReference: r[13] || "",
      paymentMethod: r[14] || "",
    }));

    return NextResponse.json({ registrations: dataRows.reverse() });
  } catch (error) {
    console.error("Admin GET error:", error);
    return NextResponse.json(
      { error: "Failed to load registrations from Google Sheets." },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { paymentReference, status } = body;

    if (!paymentReference || status !== "Paid & Verified") {
      return NextResponse.json(
        { error: "Valid paymentReference and status are required." },
        { status: 400 }
      );
    }

    const updated = await updateRegistrationPaymentStatus(
      paymentReference,
      "Paid & Verified"
    );

    if (!updated) {
      return NextResponse.json(
        { error: "Registration matching that payment reference was not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Admin PATCH error:", error);
    return NextResponse.json(
      { error: "Failed to update payment status." },
      { status: 500 }
    );
  }
}