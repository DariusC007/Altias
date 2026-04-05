interface SiteReport {
  name: string
  domain: string
  totalViews: number
  uniqueVisitors: number
  topPages: { url: string; views: number }[]
  topReferrers: { referrer: string; views: number }[]
}

export function buildWeeklyReportEmail(
  userEmail: string,
  siteReports: SiteReport[],
  appUrl: string
): string {
  const weekLabel = new Date().toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })

  const siteBlocks = siteReports.map((site) => {
    const topPagesRows = site.topPages
      .slice(0, 5)
      .map(
        (p) => `
        <tr>
          <td style="padding:8px 12px;font-size:13px;color:#374151;border-bottom:1px solid #f3f4f6;max-width:280px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${p.url}</td>
          <td style="padding:8px 12px;font-size:13px;color:#374151;border-bottom:1px solid #f3f4f6;text-align:right;font-weight:600;">${p.views.toLocaleString()}</td>
        </tr>`
      )
      .join('')

    const topReferrersRows = site.topReferrers
      .slice(0, 3)
      .map(
        (r) => `
        <tr>
          <td style="padding:8px 12px;font-size:13px;color:#374151;border-bottom:1px solid #f3f4f6;">${r.referrer || 'Direct / None'}</td>
          <td style="padding:8px 12px;font-size:13px;color:#374151;border-bottom:1px solid #f3f4f6;text-align:right;font-weight:600;">${r.views.toLocaleString()}</td>
        </tr>`
      )
      .join('')

    return `
    <div style="background:#ffffff;border:1px solid #e5e7eb;border-radius:12px;padding:28px;margin-bottom:24px;">
      <h2 style="margin:0 0 4px 0;font-size:18px;font-weight:700;color:#111827;">${site.name}</h2>
      <p style="margin:0 0 24px 0;font-size:13px;color:#6b7280;">${site.domain}</p>

      <div style="display:flex;gap:16px;margin-bottom:28px;">
        <div style="flex:1;background:#f9fafb;border-radius:10px;padding:16px 20px;">
          <p style="margin:0 0 4px 0;font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:0.05em;color:#6b7280;">Page Views</p>
          <p style="margin:0;font-size:28px;font-weight:700;color:#111827;">${site.totalViews.toLocaleString()}</p>
        </div>
        <div style="flex:1;background:#f9fafb;border-radius:10px;padding:16px 20px;">
          <p style="margin:0 0 4px 0;font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:0.05em;color:#6b7280;">Unique Visitors</p>
          <p style="margin:0;font-size:28px;font-weight:700;color:#111827;">${site.uniqueVisitors.toLocaleString()}</p>
        </div>
      </div>

      ${
        topPagesRows
          ? `<h3 style="margin:0 0 8px 0;font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:0.05em;color:#6b7280;">Top Pages</h3>
        <table style="width:100%;border-collapse:collapse;margin-bottom:24px;">
          <thead>
            <tr style="background:#f9fafb;">
              <th style="padding:8px 12px;font-size:11px;font-weight:700;text-transform:uppercase;color:#9ca3af;text-align:left;border-bottom:1px solid #e5e7eb;">Page</th>
              <th style="padding:8px 12px;font-size:11px;font-weight:700;text-transform:uppercase;color:#9ca3af;text-align:right;border-bottom:1px solid #e5e7eb;">Views</th>
            </tr>
          </thead>
          <tbody>${topPagesRows}</tbody>
        </table>`
          : ''
      }

      ${
        topReferrersRows
          ? `<h3 style="margin:0 0 8px 0;font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:0.05em;color:#6b7280;">Top Sources</h3>
        <table style="width:100%;border-collapse:collapse;">
          <thead>
            <tr style="background:#f9fafb;">
              <th style="padding:8px 12px;font-size:11px;font-weight:700;text-transform:uppercase;color:#9ca3af;text-align:left;border-bottom:1px solid #e5e7eb;">Source</th>
              <th style="padding:8px 12px;font-size:11px;font-weight:700;text-transform:uppercase;color:#9ca3af;text-align:right;border-bottom:1px solid #e5e7eb;">Visits</th>
            </tr>
          </thead>
          <tbody>${topReferrersRows}</tbody>
        </table>`
          : ''
      }
    </div>`
  }).join('')

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Your Weekly Analytics Report</title>
</head>
<body style="margin:0;padding:0;background:#f3f4f6;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f3f4f6;padding:40px 16px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;">

          <!-- Header -->
          <tr>
            <td style="padding-bottom:24px;">
              <div style="display:flex;align-items:center;gap:10px;">
                <span style="font-size:22px;font-weight:800;color:#111827;letter-spacing:-0.5px;">Altias</span>
                <span style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;color:#6b7280;margin-left:6px;">Analytics</span>
              </div>
            </td>
          </tr>

          <!-- Intro card -->
          <tr>
            <td style="background:#111827;border-radius:12px;padding:28px 32px;margin-bottom:24px;display:block;">
              <p style="margin:0 0 6px 0;font-size:13px;font-weight:600;color:#9ca3af;text-transform:uppercase;letter-spacing:0.05em;">Week ending ${weekLabel}</p>
              <h1 style="margin:0 0 8px 0;font-size:24px;font-weight:800;color:#ffffff;line-height:1.2;">Your weekly analytics summary</h1>
              <p style="margin:0;font-size:14px;color:#9ca3af;">Here's how your sites performed over the last 7 days.</p>
            </td>
          </tr>

          <tr><td style="height:24px;"></td></tr>

          <!-- Site blocks -->
          <tr>
            <td>${siteBlocks}</td>
          </tr>

          <!-- CTA -->
          <tr>
            <td style="text-align:center;padding:8px 0 32px;">
              <a href="${appUrl}/dashboard" style="display:inline-block;background:#111827;color:#ffffff;text-decoration:none;font-size:14px;font-weight:700;padding:14px 32px;border-radius:10px;">View Full Dashboard →</a>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="text-align:center;padding-bottom:40px;">
              <p style="margin:0 0 6px 0;font-size:12px;color:#9ca3af;">You're receiving this because you enabled weekly reports in Altias.</p>
              <a href="${appUrl}/account" style="font-size:12px;color:#6b7280;">Manage email preferences</a>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
}
