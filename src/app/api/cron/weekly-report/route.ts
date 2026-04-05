export const dynamic = 'force-dynamic'

import { createServiceClient } from '@/lib/supabase/service'
import { Resend } from 'resend'
import { buildWeeklyReportEmail } from '@/lib/email-template'
import { NextResponse } from 'next/server'

export async function GET(req: Request) {
  const resend = new Resend(process.env.RESEND_API_KEY)
  const authHeader = req.headers.get('authorization')
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const supabase = createServiceClient()
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'

  // Get all users with weekly reports enabled
  const { data: settings, error: settingsError } = await supabase
    .from('user_settings')
    .select('user_id')
    .eq('weekly_reports_enabled', true)

  if (settingsError) {
    console.error('Failed to fetch user settings:', settingsError)
    return NextResponse.json({ error: 'Failed to fetch user settings' }, { status: 500 })
  }

  if (!settings || settings.length === 0) {
    return NextResponse.json({ sent: 0 })
  }

  const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()
  let sent = 0
  const errors: string[] = []

  for (const setting of settings) {
    try {
      // Get user email
      const { data: { user }, error: userError } = await supabase.auth.admin.getUserById(setting.user_id)
      if (userError || !user?.email) continue

      // Get user's sites
      const { data: sites } = await supabase
        .from('sites')
        .select('id, name, domain')
        .eq('user_id', setting.user_id)

      if (!sites || sites.length === 0) continue

      // Get stats for each site
      const siteReports = await Promise.all(
        sites.map(async (site) => {
          const { data: stats } = await supabase.rpc('get_site_stats', {
            p_site_id: site.id,
            p_from: weekAgo,
          })

          const s = stats as {
            total_views: number
            unique_visitors: number
            top_pages: { url: string; views: number }[]
            top_referrers: { referrer: string; views: number }[]
          } | null

          return {
            name: site.name ?? '',
            domain: site.domain ?? '',
            totalViews: s?.total_views ?? 0,
            uniqueVisitors: s?.unique_visitors ?? 0,
            topPages: s?.top_pages ?? [],
            topReferrers: s?.top_referrers ?? [],
          }
        })
      )

      const html = buildWeeklyReportEmail(user.email, siteReports, appUrl)

      await resend.emails.send({
        from: 'Altias <reports@altias.io>',
        to: user.email,
        subject: `Your weekly analytics report`,
        html,
      })

      sent++
    } catch (err) {
      errors.push(`${setting.user_id}: ${String(err)}`)
    }
  }

  if (errors.length > 0) {
    console.error('Weekly report errors:', errors)
  }

  return NextResponse.json({ sent, errors: errors.length })
}
