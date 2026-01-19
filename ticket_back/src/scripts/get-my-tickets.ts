import { supabase } from '../lib/supabase';

async function getMyTickets() {
    const email = 'ticket.user.test.123@gmail.com';
    const password = 'Password123!';

    console.log(`1. Authenticating as ${email}...`);

    const { data, error } = await supabase.auth.signInWithPassword({ email, password });

    if (error || !data.user) {
        console.error('❌ Authentication failed:', error?.message);
        process.exit(1);
    }

    const token = data.session?.access_token;
    console.log('✅ Authenticated.');

    console.log('\n2. Fetching tickets from /api/tickets/my...');

    try {
        const response = await fetch('http://localhost:3001/api/tickets/my', {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        });

        const result = await response.json();

        if (response.ok) {
            console.log('✅ My Tickets:');
            console.dir(result, { depth: null, colors: true });
        } else {
            console.error('❌ API Error:', result);
        }

    } catch (err) {
        console.error('❌ Network Error:', err);
    }
}

getMyTickets();
