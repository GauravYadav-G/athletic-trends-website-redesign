# athletictrends

## Enquiry email delivery

The contact and quote forms submit to `POST /api/enquiry`, which sends formatted HTML and plain-text emails through Zoho SMTP using `nodemailer`.

### Environment variables

Create `.env.local` for local development (all `.env*` files are gitignored) and configure the same variables in your production hosting environment:

- `SMTP_HOST` — Zoho SMTP host (`smtp.zoho.com` verified for this mailbox)
- `SMTP_PORT` — SMTP port (`465`)
- `SMTP_SECURE` — `true` for port `465` (SSL/TLS)
- `SMTP_USER` — Zoho mailbox address (`sales@athletictrends.in`)
- `SMTP_PASS` — Zoho app password
- `SMTP_FROM` — Sender header (`"Athletic Trends <sales@athletictrends.in>"`)
- `SMTP_TO` — Recipient inbox(es), comma-separated (`info@athletictrends.in`)
