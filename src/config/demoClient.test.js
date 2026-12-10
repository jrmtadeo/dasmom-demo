import { before, test } from 'node:test';
import assert from 'node:assert/strict';

const storage = new Map();
globalThis.localStorage = {
    getItem: key => storage.get(key) || null,
    setItem: (key, value) => storage.set(key, value),
    removeItem: key => storage.delete(key),
};

let createDemoClient;
before(async () => {
    ({ createDemoClient } = await import('./demoClient.js'));
});

test('demo staff credentials create a local session and reject an incorrect password', async () => {
    const client = createDemoClient();
    const accepted = await client.auth.signInWithPassword({ email: 'staff@dasmom.demo', password: 'Demo123!' });
    assert.equal(accepted.data.user.id, 'demo-staff');
    assert.equal((await client.auth.getSession()).data.session.user.email, 'staff@dasmom.demo');

    const rejected = await client.auth.signInWithPassword({ email: 'staff@dasmom.demo', password: 'wrong' });
    assert.equal(rejected.error.code, 'invalid_credentials');
});

test('all four demo roles have working credentials and the expected role', async () => {
    const client = createDemoClient();
    const accounts = [
        { email: 'admin@dasmom.demo', id: 'demo-admin', role: 'admin' },
        { email: 'cho.personnel@dasmom.demo', id: 'demo-cho', role: 'cho personnel' },
        { email: 'staff@dasmom.demo', id: 'demo-staff', role: 'station staff' },
        { email: 'mother@dasmom.demo', id: 'mother-001', role: 'mother' },
    ];

    for (const account of accounts) {
        const signedIn = await client.auth.signInWithPassword({ email: account.email, password: 'Demo123!' });
        assert.equal(signedIn.error, null);
        assert.equal(signedIn.data.user.id, account.id);
        const { data: user } = await client.from('users').select('usertype').eq('id', account.id).single();
        const { data: userType } = await client.from('user_type').select('user_type').eq('id', user.usertype).single();
        assert.equal(userType.user_type, account.role);
    }

    await client.auth.signInWithPassword({ email: 'cho.personnel@dasmom.demo', password: 'Demo123!' });
    const { data: signedInChoScope } = await client.rpc('get_inventory_user_scope');
    assert.equal(signedInChoScope.can_view_other_stations, true);
    await client.auth.signInWithPassword({ email: 'staff@dasmom.demo', password: 'Demo123!' });
    const { data: stationStaffScope } = await client.rpc('get_inventory_user_scope');
    assert.equal(stationStaffScope.can_view_other_stations, false);
});

test('demo table changes persist in browser storage and support nested patient lookups', async () => {
    const client = createDemoClient();
    const { data: inserted, error } = await client.from('demo_test_rows')
        .insert({ name: 'local edit' })
        .select('id, name')
        .single();

    assert.equal(error, null);
    assert.equal(inserted.name, 'local edit');
    assert.ok(storage.has('dasmom_demo_database_v1'));

    const { data: patientVisit } = await client.from('prenatal_visits')
        .select('patient_id, patient_basic_info!inner(first_name, last_name)')
        .eq('id', 'prenatal-2')
        .single();
    assert.equal(patientVisit.patient_basic_info.first_name, 'Aira');
});

test('local data services simulate role creation, email, and chat', async () => {
    const client = createDemoClient();
    const { data: roleId, error: roleError } = await client.rpc('create_user_type', { p_user_type: 'Demo Nurse' });

    assert.equal(roleError, null);
    assert.ok(roleId);
    const rolePermissions = await client.from('role_permissions').select('permission_key')
        .eq('role_id', roleId);
    assert.ok(rolePermissions.data.length > 0);

    const email = await client.simulations.invoke('visit-scheduled-email', { body: { patientId: 'mother-001' } });
    assert.equal(email.error, null);
    assert.equal(email.data.emailSent, true);

    const chat = await client.simulations.invoke('gemini-chat', { body: { message: 'Where are my appointments?' } });
    assert.equal(chat.error, null);
    assert.match(chat.data.response, /Appointments/);
});

test('upgrades existing local data with the new CHO Personnel demo account', async () => {
    const savedDatabase = JSON.parse(storage.get('dasmom_demo_database_v1'));
    savedDatabase.user_type = savedDatabase.user_type.filter(row => row.id !== 'role-cho');
    savedDatabase.users = savedDatabase.users.filter(row => row.id !== 'demo-cho');
    savedDatabase.staff_profiles = savedDatabase.staff_profiles.filter(row => row.id !== 'demo-cho');
    savedDatabase.demo_accounts = savedDatabase.demo_accounts.filter(row => row.email !== 'cho.personnel@dasmom.demo');
    savedDatabase.role_permissions = savedDatabase.role_permissions.filter(row => row.role_id !== 'role-cho');
    storage.set('dasmom_demo_database_v1', JSON.stringify(savedDatabase));

    const { createDemoClient: createMigratedClient } = await import(`./demoClient.js?upgrade=${Date.now()}`);
    const client = createMigratedClient();
    const signedIn = await client.auth.signInWithPassword({
        email: 'cho.personnel@dasmom.demo',
        password: 'Demo123!',
    });

    assert.equal(signedIn.error, null);
    assert.equal(signedIn.data.user.id, 'demo-cho');
    const { data: permissions } = await client.from('role_permissions')
        .select('permission_key')
        .eq('role_id', 'role-cho');
    assert.ok(permissions.length > 0);
});
