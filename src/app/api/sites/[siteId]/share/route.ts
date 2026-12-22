import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { createServiceClient } from '@/lib/supabase/service'

export async function POST(
  req: Request,
  { params }: { params: { siteId: string } }
) {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  // Verify ownership
  const { data: site } = await supabase
    .from('sites')
    .select('id, user_id, is_public')
    .eq('id', params.siteId)
    .single()

  if (!site || site.user_id !== user.id) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 })
  }

  const body = await req.json().catch(() => null)
  if (typeof body?.enable !== 'boolean') {
    return NextResponse.json({ error: 'enable must be a boolean' }, { status: 400 })
  }

  const db = createServiceClient()

  const { data: updated, error } = await db
    .from('sites')
    .update({ is_public: body.enable })
    .eq('id', params.siteId)
    .select('is_public, share_token')
    .single()

  if (error) {
    return NextResponse.json({ error: 'DB error' }, { status: 500 })
  }

  return NextResponse.json({ is_public: updated.is_public, share_token: updated.share_token })
}
