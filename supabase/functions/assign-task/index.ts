import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from "https://esm.sh/@supabase/supabase-js@2"

const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
    // Handle CORS preflight request
    if (req.method === 'OPTIONS') {
        return new Response('ok', { headers: corsHeaders })
    }

    try {
        // 1. Create Supabase Client with Admin Context (Service Role) to bypass RLS if needed,
        // OR use the user's Auth context to verify they are a parent.
        // For this business logic, we want strict parent checking.
        const supabaseClient = createClient(
            Deno.env.get('SUPABASE_URL') ?? '',
            Deno.env.get('SUPABASE_ANON_KEY') ?? '',
            { global: { headers: { Authorization: req.headers.get('Authorization')! } } }
        )

        // 2. Get User
        const {
            data: { user },
        } = await supabaseClient.auth.getUser()

        if (!user) {
            throw new Error('Unauthorized')
        }

        // 3. Parse Body
        const { childId, title, points, category, icon } = await req.json()

        if (!childId || !title || !points || !category) {
            throw new Error('Missing required fields')
        }

        // 4. Verify Parent-Child Relationship
        // We can query the family_links table.
        const { data: familyLink, error: familyError } = await supabaseClient
            .from('family_links')
            .select('*')
            .eq('parent_id', user.id)
            .eq('child_id', childId)
            .single()

        if (familyError || !familyLink) {
            return new Response(
                JSON.stringify({ error: 'You are not authorized to assign tasks to this user.' }),
                { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 403 }
            )
        }

        // 5. Insert Task (Securely)
        const { data: task, error: taskError } = await supabaseClient
            .from('tasks')
            .insert([
                {
                    assigned_to: childId,
                    title,
                    category,
                    status: 'PENDING',
                    points, // Parents define points, strictly controlled here if we wanted limits
                    icon: icon || 'star',
                    created_at: new Date().toISOString()
                }
            ])
            .select()
            .single()

        if (taskError) throw taskError

        return new Response(
            JSON.stringify(task),
            { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 200 }
        )

    } catch (error) {
        return new Response(
            JSON.stringify({ error: error.message }),
            { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 400 }
        )
    }
})
