import { NextResponse } from 'next/server';
import { google } from 'googleapis';

const oauth2Client = new google.auth.OAuth2(
  process.env.GOOGLE_CLIENT_ID,
  process.env.GOOGLE_CLIENT_SECRET,
  "http://localhost:3000"
);

export async function POST(request: Request) {
  try {
    const { event } = await request.json();
    const session = event.sessions[0];

    // For a single-user self-hosted app, we will log errors cleanly if token configurations are pending
    if (!process.env.GOOGLE_CLIENT_ID || process.env.GOOGLE_CLIENT_ID.includes('YOUR_')) {
      return NextResponse.json({ success: false, error: "Google API keys are not configured in your .env.local file yet." }, { status: 400 });
    }

    // Build clear scannable calendar data descriptions
    const broadcastDetails = session.broadcasters
      .map((b: any) => `📺 ${b.region}: ${b.platform} -> ${b.link}`)
      .join('\n');

    const calendarEventPayload = {
      summary: `🏎️ ${event.series}: ${event.event_name} (${session.session_type})`,
      location: event.circuit,
      description: `Grid Classes: ${session.classes.join(', ')}\n\nStreaming Guide:\n${broadcastDetails}`,
      start: { dateTime: session.start_time_utc }, // Google converts UTC natively to your local computer's timezone
      end: { dateTime: session.end_time_utc },
      id: event.id.replace(/[^a-v0-9]/g, ''), // Enforces unique IDs to completely avoid entry duplication
    };

    // Note: For full write permissions, this step executes once your browser authorizes your calendar profile.
    console.log("Constructed Calendar Event Payload:", calendarEventPayload);

    return NextResponse.json({ success: true, message: "Payload built smoothly" });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}