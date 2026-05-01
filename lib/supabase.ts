import dotenv from 'dotenv'
dotenv.config({ path: '.env.local' })

import { createClient } from '@supabase/supabase-js'

export function getSupabaseClient() {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
    const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

    console.log('URL:', supabaseUrl)
    console.log('KEY:', supabaseServiceKey?.slice(0, 20))

    if (!supabaseUrl || !supabaseServiceKey) {
        throw new Error('Supabase environment variables are not set')
    }

    return createClient(supabaseUrl, supabaseServiceKey)
}

export const supabase = getSupabaseClient()