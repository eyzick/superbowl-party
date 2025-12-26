import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';

const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY');

const HOST_EMAILS = ['gambleisaac@gmail.com', 'meganannben@gmail.com'];

const PARTY_DETAILS = {
  date: 'February 8, 2026',
  time: '5:00 PM',
  location: '1212 Summerfield Dr, Herndon VA',
  address: '1212 Summerfield Dr, Herndon VA',
  hostName: 'Isaac & Megan',
};

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

interface BringItem {
  id: string;
  name: string;
  category: 'food' | 'drinks' | 'other';
}

interface GuestRecord {
  id: string;
  name: string;
  email: string;
  attending: boolean;
  guest_count: number;
  items: BringItem[];
  message?: string;
}

interface WebhookPayload {
  type: 'INSERT' | 'UPDATE' | 'DELETE';
  table: string;
  record: GuestRecord;
  old_record?: GuestRecord;
}

function generateEmailHTML(guest: GuestRecord): string {
  const itemsByCategory = {
    food: (guest.items || []).filter(i => i.category === 'food'),
    drinks: (guest.items || []).filter(i => i.category === 'drinks'),
    other: (guest.items || []).filter(i => i.category === 'other'),
  };

  const hasItems = (guest.items || []).length > 0;

  const itemsSection = hasItems ? `
    <tr>
      <td style="padding: 30px 40px;">
        <h2 style="color: #1a472a; font-size: 20px; margin: 0 0 20px 0;">🍕 What You're Bringing</h2>
        <table role="presentation" style="width: 100%; border-collapse: collapse;">
          ${itemsByCategory.food.length > 0 ? `
          <tr>
            <td style="padding: 10px 0;">
              <div style="background: #FFF5F0; border-radius: 8px; padding: 15px;">
                <strong style="color: #FF6B35;">🍕 Food</strong>
                <ul style="margin: 10px 0 0 0; padding-left: 20px; color: #333;">
                  ${itemsByCategory.food.map(item => `<li style="padding: 3px 0;">${item.name}</li>`).join('')}
                </ul>
              </div>
            </td>
          </tr>
          ` : ''}
          ${itemsByCategory.drinks.length > 0 ? `
          <tr>
            <td style="padding: 10px 0;">
              <div style="background: #F0FFFE; border-radius: 8px; padding: 15px;">
                <strong style="color: #4ECDC4;">🍺 Drinks</strong>
                <ul style="margin: 10px 0 0 0; padding-left: 20px; color: #333;">
                  ${itemsByCategory.drinks.map(item => `<li style="padding: 3px 0;">${item.name}</li>`).join('')}
                </ul>
              </div>
            </td>
          </tr>
          ` : ''}
          ${itemsByCategory.other.length > 0 ? `
          <tr>
            <td style="padding: 10px 0;">
              <div style="background: #FFFBF0; border-radius: 8px; padding: 15px;">
                <strong style="color: #DAA520;">🎉 Other</strong>
                <ul style="margin: 10px 0 0 0; padding-left: 20px; color: #333;">
                  ${itemsByCategory.other.map(item => `<li style="padding: 3px 0;">${item.name}</li>`).join('')}
                </ul>
              </div>
            </td>
          </tr>
          ` : ''}
        </table>
      </td>
    </tr>
  ` : '';

  const messageSection = guest.message ? `
    <tr>
      <td style="padding: 0 40px 30px 40px;">
        <div style="background: #f8f8f8; border-left: 4px solid #FFD700; padding: 15px 20px; border-radius: 0 8px 8px 0;">
          <p style="margin: 0; color: #666; font-style: italic; font-size: 14px;">Your message:</p>
          <p style="margin: 10px 0 0 0; color: #333; font-size: 16px;">"${guest.message}"</p>
        </div>
      </td>
    </tr>
  ` : '';

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Super Bowl Party RSVP Confirmation</title>
</head>
<body style="margin: 0; padding: 0; background-color: #1a472a; font-family: 'Helvetica Neue', Arial, sans-serif;">
  <table role="presentation" style="width: 100%; border-collapse: collapse;">
    <tr>
      <td align="center" style="padding: 40px 20px;">
        <table role="presentation" style="max-width: 600px; width: 100%; border-collapse: collapse; background: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 40px rgba(0,0,0,0.3);">
          <tr>
            <td style="background: linear-gradient(135deg, #1a472a 0%, #228B22 100%); padding: 40px 40px 30px 40px; text-align: center;">
              <div style="font-size: 60px; margin-bottom: 10px;">🏈</div>
              <h1 style="color: #FFD700; font-size: 32px; margin: 0; text-transform: uppercase; letter-spacing: 2px;">You're In!</h1>
              <p style="color: rgba(255,255,255,0.8); font-size: 16px; margin: 10px 0 0 0;">Super Bowl Party 2026</p>
            </td>
          </tr>
          <tr>
            <td style="padding: 30px 40px; text-align: center; border-bottom: 1px solid #eee;">
              <p style="color: #333; font-size: 18px; margin: 0; line-height: 1.6;">Hey <strong style="color: #1a472a;">${guest.name}</strong>! 🎉</p>
              <p style="color: #666; font-size: 16px; margin: 15px 0 0 0; line-height: 1.6;">Your RSVP has been confirmed. We can't wait to see you on game day!</p>
            </td>
          </tr>
          <tr>
            <td style="padding: 30px 40px;">
              <h2 style="color: #1a472a; font-size: 20px; margin: 0 0 20px 0;">📋 Your RSVP Details</h2>
              <table role="presentation" style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 12px 15px; background: #f8f8f8; border-radius: 8px 8px 0 0;">
                    <span style="color: #888; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">Name</span>
                    <p style="margin: 5px 0 0 0; color: #333; font-size: 16px; font-weight: bold;">${guest.name}</p>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 12px 15px; background: #fafafa;">
                    <span style="color: #888; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">Email</span>
                    <p style="margin: 5px 0 0 0; color: #333; font-size: 16px;">${guest.email}</p>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 12px 15px; background: #f8f8f8; border-radius: 0 0 8px 8px;">
                    <span style="color: #888; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">Total Guests</span>
                    <p style="margin: 5px 0 0 0; color: #333; font-size: 16px; font-weight: bold;">👤 ${guest.guest_count} ${guest.guest_count > 1 ? 'people' : 'person'}</p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          ${itemsSection}
          ${messageSection}
          <tr>
            <td style="padding: 30px 40px; background: linear-gradient(135deg, #1a472a 0%, #228B22 100%);">
              <h2 style="color: #FFD700; font-size: 20px; margin: 0 0 20px 0; text-align: center;">🏟️ Party Details</h2>
              <table role="presentation" style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 10px; text-align: center;">
                    <div style="background: rgba(255,255,255,0.1); border-radius: 12px; padding: 20px;">
                      <table role="presentation" style="width: 100%; border-collapse: collapse;">
                        <tr><td style="padding: 8px 0; border-bottom: 1px solid rgba(255,255,255,0.1);"><span style="font-size: 20px;">📅</span><span style="color: #fff; font-size: 16px; margin-left: 10px;">${PARTY_DETAILS.date}</span></td></tr>
                        <tr><td style="padding: 8px 0; border-bottom: 1px solid rgba(255,255,255,0.1);"><span style="font-size: 20px;">⏰</span><span style="color: #fff; font-size: 16px; margin-left: 10px;">Kickoff at ${PARTY_DETAILS.time}</span></td></tr>
                        <tr><td style="padding: 8px 0;"><span style="font-size: 20px;">📍</span><span style="color: #fff; font-size: 16px; margin-left: 10px;">${PARTY_DETAILS.address}</span></td></tr>
                      </table>
                    </div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding: 20px 40px 30px 40px; text-align: center; border-top: 1px solid #eee;">
              <p style="color: #888; font-size: 14px; margin: 0;">Questions? Reply to this email or contact ${PARTY_DETAILS.hostName}.</p>
              <p style="color: #aaa; font-size: 12px; margin: 15px 0 0 0;">🏈 Super Bowl Party 2026 • ${PARTY_DETAILS.address}</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`.trim();
}

function generateHostNotificationHTML(guest: GuestRecord): string {
  const itemsList = (guest.items || []).length > 0
    ? (guest.items || []).map(item => `• ${item.name} (${item.category})`).join('<br>')
    : 'Nothing specified yet';

  return `
<!DOCTYPE html>
<html>
<head><meta charset="UTF-8"></head>
<body style="font-family: Arial, sans-serif; background: #f5f5f5; padding: 20px;">
  <div style="max-width: 500px; margin: 0 auto; background: white; border-radius: 12px; padding: 30px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
    <h1 style="color: #1a472a; margin: 0 0 20px 0;">🏈 New RSVP!</h1>
    <p style="font-size: 18px; color: #333;"><strong>${guest.name}</strong> just RSVP'd to the Super Bowl Party!</p>
    <div style="background: #f8f8f8; border-radius: 8px; padding: 20px; margin: 20px 0;">
      <p style="margin: 0 0 10px 0;"><strong>👤 Guests:</strong> ${guest.guest_count}</p>
      <p style="margin: 0 0 10px 0;"><strong>📧 Email:</strong> ${guest.email}</p>
      <p style="margin: 0;"><strong>📦 Bringing:</strong><br>${itemsList}</p>
      ${guest.message ? `<p style="margin: 15px 0 0 0; padding-top: 15px; border-top: 1px solid #ddd;"><strong>💬 Message:</strong><br><em>"${guest.message}"</em></p>` : ''}
    </div>
    <p style="color: #888; font-size: 14px; margin: 20px 0 0 0;">${PARTY_DETAILS.date} at ${PARTY_DETAILS.time}</p>
  </div>
</body>
</html>`.trim();
}

// Rate limit: max 2 requests/second to Resend
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

async function sendEmail(to: string, subject: string, html: string): Promise<boolean> {
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: 'Super Bowl Party <party@eyzick.com>',
        to: [to],
        subject,
        html,
      }),
    });

    if (!res.ok) {
      const error = await res.text();
      console.error(`Failed to send email to ${to}:`, error);
      return false;
    }

    console.log(`Email sent to ${to}`);
    return true;
  } catch (error) {
    console.error(`Error sending email to ${to}:`, error);
    return false;
  }
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    if (!RESEND_API_KEY) {
      throw new Error('RESEND_API_KEY is not configured');
    }

    const payload = await req.json();
    let guest: GuestRecord;

    if (payload.type && payload.record) {
      if (payload.type !== 'INSERT') {
        return new Response(
          JSON.stringify({ success: true, message: 'Ignoring non-INSERT event' }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      guest = payload.record;
    } else if (payload.guest) {
      guest = {
        id: payload.guest.id,
        name: payload.guest.name,
        email: payload.guest.email,
        attending: payload.guest.attending,
        guest_count: payload.guest.guestCount || payload.guest.guest_count,
        items: payload.guest.items || [],
        message: payload.guest.message,
      };
    } else {
      throw new Error('Invalid payload format');
    }

    const guestEmailSent = await sendEmail(
      guest.email,
      "🏈 You're In! Super Bowl Party RSVP Confirmed",
      generateEmailHTML(guest)
    );

    // Delay between emails to avoid rate limiting
    await delay(600);

    const hostEmailResults: boolean[] = [];
    for (const email of HOST_EMAILS) {
      const result = await sendEmail(
        email,
        `🏈 New RSVP: ${guest.name} (${guest.guest_count} ${guest.guest_count > 1 ? 'guests' : 'guest'})`,
        generateHostNotificationHTML(guest)
      );
      hostEmailResults.push(result);
      await delay(600);
    }
    const hostEmailSent = hostEmailResults.every(result => result);

    return new Response(
      JSON.stringify({ success: true, guestEmailSent, hostEmailSent }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 200 }
    );
  } catch (error) {
    console.error('Error:', error);
    return new Response(
      JSON.stringify({ success: false, error: error.message }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 500 }
    );
  }
});
