import { supabase } from '../lib/supabase';

// Native fetch is available in Node 18+
async function createTicket() {
    const email = 'ticket.user.test.123@gmail.com';
    const password = 'Password123!';

    console.log(`1. Authenticating as ${email}...`);

    // Try login
    let { data, error } = await supabase.auth.signInWithPassword({ email, password });

    // If login fails, try signup
    if (error || !data.user) {
        console.log('Login failed:', error?.message);
        console.log('Attempting signup...');
        const signUp = await supabase.auth.signUp({ email, password });

        if (signUp.error) {
            console.error('❌ Authentication failed:', signUp.error.message);
            process.exit(1);
        }

        if (!signUp.data.session) {
            console.log('⚠️  User created but no session returned. You may need to confirm email in Supabase dashboard or check logs.');
            process.exit(1);
        }
        data = signUp.data as any; // Signup data structure matches close enough for our usage here
    }

    const token = data.session?.access_token;
    console.log('✅ Authenticated.');

    console.log('\n2. Sending POST request to /api/tickets...');

    try {
        const response = await fetch('http://localhost:3001/api/tickets', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
                subject: "Ticket from Terminal",
                description: "This ticket was created via the CLI helper script.",
                priority: "High",
                channel: "Web" // default
            })
        });

        const result = await response.json();

        if (response.ok) {
            console.log('✅ Ticket Created Successfully!');
            console.log(result);
        } else {
            console.error('❌ API Error:', result);
        }

    } catch (err) {
        console.error('❌ Network Error:', err);
    }
}

createTicket();
