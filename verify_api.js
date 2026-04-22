
const API_URL = 'http://localhost:3001';

async function verify() {
    console.log('1. Testing Dev Login...');
    const loginRes = await fetch(`${API_URL}/auth/dev-login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role: 'PARENT' })
    });

    if (!loginRes.ok) {
        throw new Error(`Login failed: ${loginRes.status} ${await loginRes.text()}`);
    }

    const { access_token } = await loginRes.json();
    console.log('   Login Success! Token received.');

    const headers = {
        'Authorization': `Bearer ${access_token}`,
        'Content-Type': 'application/json'
    };

    console.log('\n2. Testing Get Profile (GET /profiles/me)...');
    const profileRes = await fetch(`${API_URL}/profiles/me`, { headers });

    if (profileRes.ok) {
        const profile = await profileRes.json();
        console.log('   Success! Profile:', profile.name);
    } else {
        console.error('   Failed:', profileRes.status, await profileRes.text());
    }

    console.log('\n3. Testing Get Tasks (GET /tasks/my-tasks)...');
    const tasksRes = await fetch(`${API_URL}/tasks/my-tasks`, { headers });
    if (tasksRes.ok) {
        const tasks = await tasksRes.json();
        console.log(`   Success! Retrieved ${tasks.length} tasks.`);
    } else {
        console.error('   Failed:', tasksRes.status, await tasksRes.text());
    }

    console.log('\n4. Testing Social Friends (GET /social/friends)...');
    const friendRes = await fetch(`${API_URL}/social/friends`, { headers });
    if (friendRes.ok) {
        const friends = await friendRes.json();
        console.log(`   Success! Retrieved ${friends.length} friends.`);
    } else {
        console.error('   Failed:', friendRes.status, await friendRes.text());
    }
}

verify().catch(console.error);
