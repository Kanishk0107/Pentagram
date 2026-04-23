const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

async function test() {
  console.log("Testing contacts insert...");
  const res1 = await supabase.from('contacts').insert({
    first_name: 'Test',
    last_name: 'User',
    email: 'test@example.com',
    phone: '1234567890',
    interest: 'General Inquiry',
    message: 'test',
    status: 'new'
  });
  console.log("Contacts result:", res1);

  console.log("Testing estimates insert...");
  const res2 = await supabase.from('estimates').insert({
    property_type: '2bhk',
    area_sqft: 1000,
    rooms: ['living'],
    design_style: 'modern',
    package_tier: 'premium',
    timeline: '3 months',
    name: 'Test User',
    email: 'test@example.com',
    phone: '1234567890',
    message: 'test',
    total_estimate: 10000,
    status: 'new'
  });
  console.log("Estimates result:", res2);
}

test().catch(console.error);
