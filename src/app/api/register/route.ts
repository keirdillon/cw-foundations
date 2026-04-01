import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getResend } from "@/lib/resend";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const { fullName, email, office, trackInterest } = await req.json();

    if (!fullName || !email || !office || !trackInterest) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    const registration = await prisma.registration.create({
      data: { fullName, email, office, trackInterest },
    });

    // Send confirmation email to registrant
    await getResend().emails.send({
      from: "Foundations Program <foundations@mycoastalwealth.com>",
      to: email,
      subject: "You're Registered — Coastal Foundations Program",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #333;">
          <h2 style="color: #1b2235;">You're Registered!</h2>
          <p>Hi ${fullName},</p>
          <p>Thank you for registering for the <strong>Coastal Wealth Foundations Program</strong>.</p>
          <p>We've received your interest in: <strong>${trackInterest}</strong></p>
          <p>Calendar invites will follow once your registration is confirmed by our team.</p>
          <p>If you have any questions in the meantime, don't hesitate to reach out.</p>
          <br/>
          <p>Best,</p>
          <p><strong>Kristin</strong><br/>Coastal Wealth — Foundations Program</p>
        </div>
      `,
    });

    // Send admin notification
    const adminEmails = (process.env.ADMIN_EMAIL || "")
      .split(",")
      .map((e) => e.trim())
      .filter(Boolean);

    if (adminEmails.length > 0) {
      await getResend().emails.send({
        from: "Foundations Program <foundations@mycoastalwealth.com>",
        to: adminEmails,
        subject: `New Foundations Registration: ${fullName}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #333;">
            <h2 style="color: #1b2235;">New Registration</h2>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: bold;">Name</td>
                <td style="padding: 8px; border-bottom: 1px solid #eee;">${fullName}</td>
              </tr>
              <tr>
                <td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: bold;">Email</td>
                <td style="padding: 8px; border-bottom: 1px solid #eee;">${email}</td>
              </tr>
              <tr>
                <td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: bold;">Office</td>
                <td style="padding: 8px; border-bottom: 1px solid #eee;">${office}</td>
              </tr>
              <tr>
                <td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: bold;">Session Interest</td>
                <td style="padding: 8px; border-bottom: 1px solid #eee;">${trackInterest}</td>
              </tr>
              <tr>
                <td style="padding: 8px; font-weight: bold;">Registered</td>
                <td style="padding: 8px;">${new Date().toLocaleString()}</td>
              </tr>
            </table>
            <br/>
            <p><a href="https://foundations.mycoastalwealth.com/admin" style="color: #6b94ba;">View Admin Panel</a></p>
          </div>
        `,
      });
    }

    return NextResponse.json(registration, { status: 201 });
  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json(
      { error: "Failed to create registration" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const registrations = await prisma.registration.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(registrations);
  } catch (error) {
    console.error("Fetch error:", error);
    return NextResponse.json(
      { error: "Failed to fetch registrations" },
      { status: 500 }
    );
  }
}
