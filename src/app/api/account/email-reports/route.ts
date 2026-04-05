import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function PATCH(req: Request) {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { enabled } = await req.json() as { enabled: boolean }

  const { error } = await supabase
    .from('user_settings')
    .upsert({ user_id: user.id, weekly_reports_enabled: enabled, updated_at: new Date().toISOString() })

  if (error) {
    console.error('Failed to update email settings:', error)
    return NextResponse.json({ error: 'Failed to update settings' }, { status: 500 })
  }

  return NextResponse.json({ success: true })
}
