import { createClient } from '@/lib/supabase/server'

export async function getUser() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  return user
}

export async function getUserOrRedirect() {
  const user = await getUser()
  if (!user) {
    return null
  }
  return user
}

export async function hasActiveAccess(userId: string): Promise<{ hasSingleCourse: boolean; hasFullAccess: boolean }> {
  const supabase = await createClient()
  const { data: purchases } = await supabase
    .from('learn_user_purchases')
    .select('product_type, status')
    .eq('user_id', userId)
    .eq('status', 'completed')

  if (!purchases || purchases.length === 0) {
    return { hasSingleCourse: false, hasFullAccess: false }
  }

  const hasFullAccess = purchases.some(p => p.product_type === 'full_access')
  const hasSingleCourse = purchases.some(p => p.product_type === 'single_course')

  return { hasSingleCourse: hasSingleCourse || hasFullAccess, hasFullAccess }
}
