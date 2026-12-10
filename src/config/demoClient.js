const STORAGE_KEY = 'dasmom_demo_database_v1';
const SESSION_KEY = 'dasmom_demo_session_v1';
const FILES_KEY = 'dasmom_demo_files_v1';
const permissions = [
    'patient.view.own_station', 'patient.view.other_station', 'patient.register.own_station',
    'patient.register.other_station', 'prenatal.schedule.view.own_station',
    'prenatal.schedule.view.other_station', 'prenatal.record.own_station',
    'prenatal.record.other_station', 'prenatal.record.other_station_at_own_station',
    'postpartum.schedule.view.own_station', 'postpartum.schedule.view.other_station',
    'postpartum.record.own_station', 'postpartum.record.other_station',
    'vaccine.schedule.view.own_station', 'vaccine.schedule.view.other_station',
    'supplement.distribute.patient.other_station', 'inventory.main.view',
    'inventory.main.stock.add', 'inventory.main.distribute.to_stations',
    'inventory.station.view.own_station', 'inventory.station.view.other_station',
    'delivery.view.own_station', 'delivery.view.other_station', 'delivery.add.own_station',
    'newborn.view.own_station', 'newborn.view.other_station', 'edd.schedule.view.own_station',
    'edd.schedule.view.other_station', 'reports.station.view', 'reports.analytics.view',
    'reports.templates.create', 'reports.templates.edit', 'reports.analytics.export',
    'reports.station.export', 'staff.password.change.own_station',
];
const permissionCategory = key => {
    if (key.startsWith('patient.')) return 'Patient Management';
    if (key.startsWith('prenatal.') || key.startsWith('postpartum.') || key.startsWith('edd.')) return 'Visits & Scheduling';
    if (key.startsWith('delivery.') || key.startsWith('newborn.')) return 'Maternal & Newborn Care';
    if (key.startsWith('vaccine.') || key.startsWith('supplement.')) return 'Vaccinations & Supplements';
    if (key.startsWith('inventory.')) return 'Inventory Management';
    if (key.startsWith('reports.')) return 'Reports & Analytics';
    return 'User & System Administration';
};
const permissionLabel = key => key.split('.').map(part => part.replace(/_/g, ' ')).join(' · ');
const TODAY = new Date();
const dateOffset = days => {
    const date = new Date(TODAY);
    date.setDate(date.getDate() + days);
    return date.toISOString().slice(0, 10);
};

const seedDatabase = () => {
    const stations = [
        { id: 'station-1', station_name: 'Salawag Health Center' },
        { id: 'station-2', station_name: 'Paliparan Health Center' },
        { id: 'station-3', station_name: 'Dasmarinas City Health Office' },
    ];
    const userTypes = [
        { id: 'role-admin', user_type: 'admin' },
        { id: 'role-cho', user_type: 'cho personnel' },
        { id: 'role-staff', user_type: 'station staff' },
        { id: 'role-mother', user_type: 'mother' },
    ];
    const profiles = [
        { id: 'demo-admin', full_name: 'Alex Reyes', station_ass: 'station-3' },
        { id: 'demo-cho', full_name: 'Morgan Cruz', station_ass: 'station-3' },
        { id: 'demo-staff', full_name: 'Jamie Santos', station_ass: 'station-1' },
    ];
    const patients = [
        { id: 'mother-001', first_name: 'Mika', last_name: 'Rivera', date_of_birth: '1997-04-12', contact_number: '09170000001', address: 'Salawag, Dasmarinas', barangay: 'Salawag', station_ass: 'station-1', province: 'Cavite', created_at: new Date().toISOString() },
        { id: 'mother-002', first_name: 'Aira', last_name: 'Dela Cruz', date_of_birth: '1994-09-23', contact_number: '09170000002', address: 'Paliparan, Dasmarinas', barangay: 'Paliparan', station_ass: 'station-2', province: 'Cavite', created_at: new Date().toISOString() },
        { id: 'mother-003', first_name: 'Nina', last_name: 'Garcia', date_of_birth: '2000-01-30', contact_number: '09170000003', address: 'Salawag, Dasmarinas', barangay: 'Salawag', station_ass: 'station-1', province: 'Cavite', created_at: new Date().toISOString() },
        { id: 'mother-004', first_name: 'Lia', last_name: 'Mendoza', date_of_birth: '1992-11-07', contact_number: '09170000004', address: 'Burol, Dasmarinas', barangay: 'Burol', station_ass: 'station-3', province: 'Cavite', created_at: new Date().toISOString() },
        { id: 'mother-005', first_name: 'Bea', last_name: 'Castillo', date_of_birth: '1998-06-16', contact_number: '09170000005', address: 'Paliparan, Dasmarinas', barangay: 'Paliparan', station_ass: 'station-2', province: 'Cavite', created_at: new Date().toISOString() },
    ];
    const vaccineInventory = [
        { id: 'vaccine-1', vaccine_name: 'Tetanus Toxoid (TT)', quantity: 12, max_quantity: 40, unit: 'vials', minimum_stock: 20 },
        { id: 'vaccine-2', vaccine_name: 'Hepatitis B', quantity: 45, max_quantity: 60, unit: 'vials', minimum_stock: 20 },
        { id: 'vaccine-3', vaccine_name: 'BCG', quantity: 8, max_quantity: 30, unit: 'vials', minimum_stock: 15 },
    ];
    const users = [
        { id: 'demo-admin', email_address: 'admin@dasmom.demo', usertype: 'role-admin', is_archived: false, is_deactivated: false },
        { id: 'demo-cho', email_address: 'cho.personnel@dasmom.demo', usertype: 'role-cho', is_archived: false, is_deactivated: false },
        { id: 'demo-staff', email_address: 'staff@dasmom.demo', usertype: 'role-staff', is_archived: false, is_deactivated: false },
        { id: 'mother-001', email_address: 'mother@dasmom.demo', usertype: 'role-mother', is_archived: false, is_deactivated: false },
    ];
    const pregnancies = patients.map((patient, index) => ({
        id: `pregnancy-${index + 1}`,
        patient_id: patient.id,
        pregn_postp: 'Pregnant',
        pregnancy_type: 'Singleton',
        gravida: index + 1,
        para: Math.max(0, index - 1),
        lmd: dateOffset(-150 - index * 9),
        edd: dateOffset(45 + index * 12),
        place_of_delivery: 'City Health Office 3',
        miscarriage_info: '',
        created_at: new Date().toISOString(),
    }));
    const prenatalVisits = patients.map((patient, index) => ({
        id: `prenatal-${index + 1}`,
        patient_id: patient.id,
        visit_number: index + 1,
        visit_date: index < 2 ? dateOffset(0) : dateOffset(index * 3),
        status: index === 4 ? 'Attended' : 'Scheduled',
        trimester: index < 2 ? 'Third Trimester' : 'Second Trimester',
        gestational_age: 28 + index,
        risk_factors: index === 1 ? ['Anemia'] : [],
        calculated_risk: index === 1 ? 'High Risk' : 'Normal',
        bp_systolic: 112 + index,
        bp_diastolic: 72,
        next_appt_date: dateOffset(7 + index),
        next_appt_type: 'Prenatal',
        station_ass: patient.station_ass,
        assigned_staff: 'demo-staff',
        created_at: new Date().toISOString(),
    }));
    const deliveries = [{
        id: 'delivery-001', mother_id: 'mother-004', delivery_date: dateOffset(-18),
        delivery_type: 'Normal Vaginal Delivery', complications: 'None', risk_level: 'Low',
        station_ass: 'station-3', created_at: new Date().toISOString(),
    }];
    const newborns = [{
        id: 'newborn-001', mother_id: 'mother-004', baby_name: 'Baby Lia',
        date_of_birth: dateOffset(-18), sex: 'Female', birth_weight: 3.1,
        station_ass: 'station-3', created_at: new Date().toISOString(),
    }];

    return {
        stations,
        user_type: userTypes,
        users,
        staff_profiles: profiles,
        patient_basic_info: patients,
        pregnancy_info: pregnancies,
        prenatal_visits: prenatalVisits,
        postpartum_visits: [{
            id: 'postpartum-001', delivery_id: 'delivery-001', patient_id: 'mother-004',
            visit_type: '24 hours', visit_number: 1, scheduled_date: dateOffset(0),
            scheduled_at: `${dateOffset(0)}T09:00:00`, status: 'Scheduled',
            station_ass: 'station-3', assigned_staff: 'demo-staff',
        }],
        deliveries,
        newborns,
        vaccine_inventory: vaccineInventory,
        vaccinations: patients.slice(0, 3).map((patient, index) => ({
            id: `vaccination-${index + 1}`, patient_id: patient.id,
            vaccine_inventory_id: `vaccine-${(index % 3) + 1}`, dose_number: index + 1,
            scheduled_vaccination: dateOffset(index === 0 ? 0 : 7 + index),
            status: 'Pending', station_ass: patient.station_ass, notes: '',
        })),
        supplements: [],
        supplement_inventory: [
            { id: 'supplement-1', supplement_name: 'Iron Supplements', quantity: 320, max_quantity: 500, unit: 'tablets' },
            { id: 'supplement-2', supplement_name: 'Folic Acid', quantity: 150, max_quantity: 300, unit: 'tablets' },
        ],
        station_vaccine_inventory: vaccineInventory.map(item => ({
            id: `stock-${item.id}`, vaccine_inventory_id: item.id, station_id: 'station-1',
            station_ass: 'station-1', quantity: item.quantity, max_quantity: item.max_quantity,
        })),
        station_supplement_inventory: [],
        vaccine_distribution: [],
        supplement_distribution: [],
        report_templates: [],
        role_permissions: userTypes.flatMap(role => permissions.map(permission_key => ({
            role_id: role.id, permission_key, is_allowed: true,
        }))),
        role_permission_catalog: permissions.map((permission_key, display_order) => ({
            permission_key,
            category: permissionCategory(permission_key),
            label: permissionLabel(permission_key),
            description: `Demo permission for ${permissionLabel(permission_key).toLowerCase()}.`,
            display_order: display_order + 1,
        })),
        demo_accounts: [
            { id: 'demo-admin', email: 'admin@dasmom.demo', password: 'Demo123!' },
            { id: 'demo-cho', email: 'cho.personnel@dasmom.demo', password: 'Demo123!' },
            { id: 'demo-staff', email: 'staff@dasmom.demo', password: 'Demo123!' },
            { id: 'mother-001', email: 'mother@dasmom.demo', password: 'Demo123!' },
        ],
    };
};

const readDatabase = () => {
    try {
        if (typeof localStorage === 'undefined') return seedDatabase();
        const saved = localStorage.getItem(STORAGE_KEY);
        const seed = seedDatabase();
        if (!saved) return seed;
        const merged = { ...seed, ...JSON.parse(saved) };
        for (const table of ['user_type', 'users', 'staff_profiles', 'demo_accounts']) {
            const rows = Array.isArray(merged[table]) ? merged[table] : [];
            const key = table === 'demo_accounts' ? 'email' : 'id';
            const existing = new Set(rows.map(row => row[key]));
            merged[table] = [...rows, ...seed[table].filter(row => !existing.has(row[key]))];
        }
        for (const table of ['role_permissions', 'role_permission_catalog']) {
            const rows = Array.isArray(merged[table]) ? merged[table] : [];
            if (rows.length === 0) {
                merged[table] = seed[table];
                continue;
            }
            const keyFor = row => table === 'role_permissions'
                ? `${row.role_id}:${row.permission_key}`
                : row.permission_key;
            const existing = new Set(rows.map(keyFor));
            merged[table] = [...rows, ...seed[table].filter(row => !existing.has(keyFor(row)))];
        }
        return merged;
    } catch (error) {
        console.warn('Demo data could not be loaded from browser storage; starting with sample data.', error);
        return seedDatabase();
    }
};

let database = readDatabase();
const persist = () => {
    try {
        if (typeof localStorage === 'undefined') return;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(database));
    } catch (error) {
        console.error('Demo changes could not be saved to browser storage.', error);
        throw error;
    }
};

const splitFields = value => {
    const fields = [];
    let depth = 0;
    let start = 0;
    for (let index = 0; index < value.length; index += 1) {
        if (value[index] === '(') depth += 1;
        if (value[index] === ')') depth -= 1;
        if (value[index] === ',' && depth === 0) {
            fields.push(value.slice(start, index).trim());
            start = index + 1;
        }
    }
    fields.push(value.slice(start).trim());
    return fields.filter(Boolean);
};

const relationData = (row, table, selector) => {
    const match = selector.match(/^([^:(]+?)\s*(?:\((.*)\))?$/);
    if (!match) return [selector.trim(), row[selector.trim()]];
    const relation = match[1].trim();
    const nestedFields = match[2] || '*';
    const aliasMatch = relation.match(/^([^:!]+)(?::([^!]+))?(?:!(.+))?$/);
    const alias = aliasMatch[1];
    const targetTable = aliasMatch[3] && aliasMatch[2] ? aliasMatch[2] : alias;
    const relationKey = aliasMatch[3] || aliasMatch[2];
    const foreignKey = relationKey && relationKey.endsWith('_fkey')
        ? relationKey.match(/(mother|patient|delivery|pregnancy|station|newborn|assigned_staff|performed_by|attending_staff)_id_fkey$/)?.[1] + '_id'
        : relationKey;
    const fallbackKeys = {
        patient_basic_info: ['patient_id', 'mother_id'],
        deliveries: ['delivery_id'],
        stations: ['station_ass', 'station_id'],
        vaccine_inventory: ['vaccine_inventory_id'],
        supplement_inventory: ['supplement_inventory_id'],
        staff_profiles: ['assigned_staff', 'performed_by', 'attending_staff'],
        newborns: ['newborn_id', 'id'],
    };
    const sourceId = foreignKey && foreignKey !== 'inner' && row[foreignKey] != null
        ? row[foreignKey]
        : (fallbackKeys[targetTable] || [`${targetTable}_id`]).map(key => row[key]).find(value => value != null);
    const target = (database[targetTable] || []).find(item => item.id === sourceId)
        || (database[targetTable] || []).find(item => item.id === row.id);
    return [alias, target ? project(target, nestedFields, targetTable) : null];
};

const project = (row, columns, table) => {
    if (!row || columns.trim() === '*' || !columns.trim()) return { ...row };
    const result = {};
    for (const selector of splitFields(columns.replace(/\s+/g, ' '))) {
        if (selector.includes('(')) {
            const [key, value] = relationData(row, table, selector);
            result[key] = value;
            continue;
        }
        const [alias, field] = selector.split(':').map(part => part.trim());
        const column = field || alias;
        if (Object.prototype.hasOwnProperty.call(row, column)) result[alias] = row[column];
    }
    return result;
};

const compare = (left, operator, right) => {
    if (operator === 'eq') return left === right;
    if (operator === 'neq') return left !== right;
    if (operator === 'gt') return left > right;
    if (operator === 'gte') return left >= right;
    if (operator === 'lt') return left < right;
    if (operator === 'lte') return left <= right;
    if (operator === 'in') return right.includes(left);
    if (operator === 'is') return right === 'null' ? left == null : left === right;
    if (operator === 'contains') return Array.isArray(left)
        ? right.every(value => left.includes(value))
        : Object.entries(right).every(([key, value]) => left?.[key] === value);
    if (operator === 'overlaps') return Array.isArray(left) && right.some(value => left.includes(value));
    if (operator === 'ilike') return new RegExp(`^${String(right).replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/%/g, '.*').replace(/_/g, '.')}$`, 'i').test(String(left ?? ''));
    return true;
};

const getFieldValue = (row, field, table) => {
    const parts = field.split('.');
    let value = row;
    for (const [index, part] of parts.entries()) {
        if (value == null) return undefined;
        if (index === 0 && !Object.prototype.hasOwnProperty.call(value, part)) {
            value = relationData(value, table, `${part}(*)`)[1];
        } else {
            value = value[part];
        }
    }
    return value;
};

const splitFilterExpression = expression => {
    const values = [];
    let depth = 0;
    let start = 0;
    for (let index = 0; index < expression.length; index += 1) {
        if (expression[index] === '(') depth += 1;
        if (expression[index] === ')') depth -= 1;
        if (expression[index] === ',' && depth === 0) {
            values.push(expression.slice(start, index).trim());
            start = index + 1;
        }
    }
    values.push(expression.slice(start).trim());
    return values.filter(Boolean);
};

const matchesExpression = (row, rawExpression, table) => {
    const expression = rawExpression.trim();
    const group = expression.match(/^(or|and)\((.*)\)$/);
    if (group) {
        const nested = splitFilterExpression(group[2]).map(term => matchesExpression(row, term, table));
        return group[1] === 'and' ? nested.every(Boolean) : nested.some(Boolean);
    }
    const parts = expression.split('.');
    const field = parts.shift();
    let operator = parts.shift();
    let value = parts.join('.');
    if (operator === 'not') {
        operator = parts.shift();
        value = parts.join('.');
        return !compare(getFieldValue(row, field, table), operator, value === 'null' ? null : value);
    }
    if (value.startsWith('(') && value.endsWith(')')) {
        value = value.slice(1, -1).split(',').map(item => item.trim());
    } else if (value === 'null') {
        value = null;
    } else if (value === 'true' || value === 'false') {
        value = value === 'true';
    }
    return compare(getFieldValue(row, field, table), operator, value);
};

class DemoQuery {
    constructor(table) {
        this.table = table;
        this.action = 'select';
        this.columns = '*';
        this.filters = [];
        this.orders = [];
        this.limitCount = null;
        this.offset = 0;
        this.payload = null;
        this.returnSingle = false;
        this.returnMaybeSingle = false;
        this.countRequested = false;
        this.headOnly = false;
        this.conflictColumns = ['id'];
    }
    select(columns = '*', options = {}) {
        this.columns = columns;
        this.countRequested = options.count === 'exact';
        this.headOnly = options.head === true;
        return this;
    }
    insert(rows) { this.action = 'insert'; this.payload = Array.isArray(rows) ? rows : [rows]; return this; }
    upsert(rows, options = {}) {
        this.action = 'upsert';
        this.payload = Array.isArray(rows) ? rows : [rows];
        if (options.onConflict) this.conflictColumns = options.onConflict.split(',').map(column => column.trim());
        return this;
    }
    update(values) { this.action = 'update'; this.payload = values; return this; }
    delete() { this.action = 'delete'; return this; }
    eq(field, value) { this.filters.push({ field, operator: 'eq', value }); return this; }
    neq(field, value) { this.filters.push({ field, operator: 'neq', value }); return this; }
    gt(field, value) { this.filters.push({ field, operator: 'gt', value }); return this; }
    gte(field, value) { this.filters.push({ field, operator: 'gte', value }); return this; }
    lt(field, value) { this.filters.push({ field, operator: 'lt', value }); return this; }
    lte(field, value) { this.filters.push({ field, operator: 'lte', value }); return this; }
    in(field, value) { this.filters.push({ field, operator: 'in', value }); return this; }
    is(field, value) { this.filters.push({ field, operator: 'is', value }); return this; }
    not(field, operator, value) { this.filters.push({ field, operator: `not_${operator}`, value }); return this; }
    ilike(field, value) { this.filters.push({ field, operator: 'ilike', value }); return this; }
    like(field, value) { this.filters.push({ field, operator: 'ilike', value }); return this; }
    contains(field, value) { this.filters.push({ field, operator: 'contains', value }); return this; }
    overlaps(field, value) { this.filters.push({ field, operator: 'overlaps', value }); return this; }
    match(values) {
        Object.entries(values).forEach(([field, value]) => this.eq(field, value));
        return this;
    }
    filter(field, operator, value) {
        this.filters.push({ field, operator, value });
        return this;
    }
    or(expression) { this.filters.push({ operator: 'or', value: Array.isArray(expression) ? expression.join(',') : expression }); return this; }
    order(field, options = {}) { this.orders.push({ field, ascending: options.ascending !== false }); return this; }
    limit(count) { this.limitCount = count; return this; }
    range(from, to) { this.offset = from; this.limitCount = to - from + 1; return this; }
    single() { this.returnSingle = true; return this; }
    maybeSingle() { this.returnMaybeSingle = true; return this; }
    then(resolve, reject) { return this.execute().then(resolve, reject); }

    matches(row) {
        return this.filters.every(filter => {
            if (filter.operator === 'or') {
                return matchesExpression(row, `or(${filter.value})`, this.table);
            }
            if (filter.operator.startsWith('not_')) {
                return !compare(getFieldValue(row, filter.field, this.table), filter.operator.slice(4), filter.value);
            }
            return compare(getFieldValue(row, filter.field, this.table), filter.operator, filter.value);
        });
    }

    async execute() {
        if (!database[this.table]) database[this.table] = [];
        let rows = database[this.table];
        let changed = [];
        if (this.action === 'insert') {
            changed = this.payload.map(item => ({ id: item.id || `${this.table}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, created_at: new Date().toISOString(), ...item }));
            rows.push(...changed);
            persist();
            rows = changed;
        } else if (this.action === 'upsert') {
            changed = this.payload.map(item => {
                const index = rows.findIndex(row => this.conflictColumns.every(column => row[column] === item[column]));
                if (index < 0) {
                    const inserted = { id: item.id || `${this.table}-${Date.now()}`, ...item };
                    rows.push(inserted);
                    return inserted;
                }
                rows[index] = { ...rows[index], ...item };
                return rows[index];
            });
            persist();
            rows = changed;
        } else {
            const matched = rows.filter(row => this.matches(row));
            if (this.action === 'update') {
                changed = matched.map(row => Object.assign(row, this.payload));
                persist();
                rows = changed;
            } else if (this.action === 'delete') {
                database[this.table] = rows.filter(row => !this.matches(row));
                persist();
                rows = matched;
            } else {
                rows = matched;
            }
        }
        const count = rows.length;
        for (const order of [...this.orders].reverse()) {
            rows = [...rows].sort((a, b) => {
                const comparison = String(a[order.field] ?? '').localeCompare(String(b[order.field] ?? ''), undefined, { numeric: true });
                return order.ascending ? comparison : -comparison;
            });
        }
        if (this.offset) rows = rows.slice(this.offset);
        if (this.limitCount != null) rows = rows.slice(0, this.limitCount);
        const result = this.headOnly ? null : rows.map(row => project(row, this.columns, this.table));
        if (this.returnSingle || this.returnMaybeSingle) {
            return { data: result?.[0] || null, count: this.countRequested ? count : null, error: null };
        }
        return { data: result, count: this.countRequested ? count : null, error: null };
    }
}

export const createDemoClient = () => {
    const listeners = new Set();
    const currentSession = () => {
        try {
            if (typeof localStorage === 'undefined') return null;
            return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
        }
        catch { return null; }
    };
    const currentUserId = () => currentSession()?.user?.id || null;
    const currentRole = () => {
        const user = database.users.find(item => item.id === currentUserId());
        return database.user_type.find(item => item.id === user?.usertype)?.user_type?.toLowerCase() || '';
    };
    const permissionAllowed = permissionKey => {
        if (currentRole() === 'admin') return true;
        const user = database.users.find(item => item.id === currentUserId());
        return database.role_permissions.find(item =>
            item.role_id === user?.usertype && item.permission_key === permissionKey
        )?.is_allowed === true;
    };
    const emitAuth = (event, session) => listeners.forEach(callback => callback(event, session));
    const auth = {
        async getSession() { return { data: { session: currentSession() }, error: null }; },
        async getUser() { return { data: { user: currentSession()?.user || null }, error: null }; },
        async signInWithPassword({ email, password }) {
            const account = database.demo_accounts.find(item => item.email === String(email).toLowerCase());
            if (!account || password !== account.password) {
                return { data: { user: null, session: null }, error: { message: 'Invalid login credentials', status: 400, code: 'invalid_credentials' } };
            }
            const session = { user: { id: account.id, email: String(email).toLowerCase(), last_sign_in_at: new Date().toISOString() }, access_token: 'demo-session' };
            if (typeof localStorage !== 'undefined') localStorage.setItem(SESSION_KEY, JSON.stringify(session));
            emitAuth('SIGNED_IN', session);
            return { data: { user: session.user, session }, error: null };
        },
        async signOut() {
            if (typeof localStorage !== 'undefined') localStorage.removeItem(SESSION_KEY);
            emitAuth('SIGNED_OUT', null);
            return { error: null };
        },
        onAuthStateChange(callback) {
            listeners.add(callback);
            return { data: { subscription: { unsubscribe: () => listeners.delete(callback) } } };
        },
        async updateUser(attributes = {}) {
            const userId = currentUserId();
            const session = currentSession();
            const account = database.demo_accounts.find(item => item.id === userId);
            if (!session?.user || !account) return { data: { user: null }, error: { message: 'No demo account is signed in.' } };
            if (attributes.password) {
                account.password = attributes.password;
                persist();
            }
            if (attributes.email) {
                account.email = attributes.email.trim().toLowerCase();
                session.user.email = account.email;
                localStorage.setItem(SESSION_KEY, JSON.stringify(session));
                const user = database.users.find(item => item.id === userId);
                if (user) user.email_address = account.email;
                persist();
            }
            return { data: { user: session.user }, error: null };
        },
        async signInWithOAuth() { return { data: null, error: { message: 'Google sign-in is unavailable in demo mode.' } }; },
    };
    const channel = {
        on() { return this; },
        subscribe() { return this; },
        unsubscribe() { return Promise.resolve('ok'); },
    };
    return {
        auth,
        from(table) { return new DemoQuery(table); },
        async rpc(name, args = {}) {
            if (name === 'get_my_permissions') {
                const user = database.users.find(item => item.id === currentUserId());
                const role = database.user_type.find(item => item.id === user?.usertype)?.user_type?.toLowerCase();
                return {
                    data: permissions.map(permission_key => ({
                        permission_key,
                        is_allowed: role === 'admin' || permissionAllowed(permission_key),
                    })),
                    error: null,
                };
            }
            if (name === 'has_permission') return { data: permissionAllowed(args.p_permission_key), error: null };
            if (name === 'get_inventory_user_scope') {
                const userId = currentUserId() || 'demo-admin';
                const profile = database.staff_profiles.find(item => item.id === userId);
                const station = database.stations.find(item => item.id === profile?.station_ass);
                const user = database.users.find(item => item.id === userId);
                const role = database.user_type.find(item => item.id === user?.usertype)?.user_type || 'admin';
                return {
                    data: {
                        user_id: userId,
                        role,
                        station_id: profile?.station_ass || null,
                        station_name: station?.station_name || null,
                        can_view_other_stations: ['admin', 'cho personnel'].includes(role.toLowerCase()),
                    },
                    error: null,
                };
            }
            if (name === 'get_station_inventory_catalog') {
                const stationId = args.p_station_id;
                const stock = [
                    ...database.vaccine_inventory.map(item => ({ ...item, item_type: 'Vaccine', item_name: item.vaccine_name })),
                    ...database.supplement_inventory.map(item => ({ ...item, item_type: 'Supplement', item_name: item.supplement_name })),
                ];
                return {
                    data: stock.map((item, index) => {
                        const station = database.stations.find(entry => entry.id === stationId) || database.stations[index % database.stations.length];
                        return {
                            item_id: item.id,
                            station_id: station.id,
                            station_name: station.station_name,
                            item_name: item.item_name,
                            item_type: item.item_type,
                            quantity: item.quantity,
                            unit: item.unit,
                            batch: index + 1,
                            updated_at: new Date().toISOString(),
                            brand: item.brand || '',
                            expiration_date: dateOffset(180 + index * 30),
                        };
                    }),
                    error: null,
                };
            }
            if (name === 'get_distribution_releasers') {
                const ids = args.p_user_ids || [];
                return {
                    data: database.staff_profiles.filter(profile => ids.includes(profile.id)).map(profile => ({
                        id: profile.id,
                        full_name: profile.full_name,
                        email_address: database.users.find(user => user.id === profile.id)?.email_address || '',
                    })),
                    error: null,
                };
            }
            if (name === 'get_staff_directory') return {
                data: database.staff_profiles.map(profile => {
                    const user = database.users.find(item => item.id === profile.id);
                    return {
                        id: profile.id,
                        full_name: profile.full_name,
                        email_address: user?.email_address || '',
                        user_type: database.user_type.find(item => item.id === user?.usertype)?.user_type || 'station staff',
                        is_archived: user?.is_archived === true,
                        is_deactivated: user?.is_deactivated === true,
                    };
                }),
                error: null,
            };
            if (name === 'get_public_landing_stats') return {
                data: {
                    mothers: database.patient_basic_info.length,
                    vaccinations: database.vaccinations.length,
                    stations: database.stations.length,
                    deliveries: database.deliveries.length,
                },
                error: null,
            };
            if (name === 'get_dashboard_overview') return {
                data: {
                    totalPatients: database.patient_basic_info.length,
                    totalNewborns: database.newborns.length,
                    highRisk: database.prenatal_visits.filter(visit => visit.calculated_risk && visit.calculated_risk !== 'Normal').length,
                    trimesterDist: database.pregnancy_info.reduce((distribution, pregnancy) => {
                        const weeks = Math.floor((TODAY - new Date(pregnancy.lmd)) / (7 * 24 * 60 * 60 * 1000));
                        const trimesterIndex = weeks <= 12 ? 0 : weeks <= 26 ? 1 : 2;
                        distribution[trimesterIndex].count += 1;
                        return distribution;
                    }, [
                        { label: 'First Trimester', color: 'tri1', count: 0 },
                        { label: 'Second Trimester', color: 'tri2', count: 0 },
                        { label: 'Third Trimester', color: 'tri3', count: 0 },
                    ]),
                },
                error: null,
            };
            if (name === 'get_assigned_staff_names') {
                const ids = args.p_staff_ids || [];
                return {
                    data: database.staff_profiles.filter(profile => ids.includes(profile.id)).map(profile => ({
                        id: profile.id,
                        full_name: profile.full_name,
                        station_name: database.stations.find(item => item.id === profile.station_ass)?.station_name || null,
                    })),
                    error: null,
                };
            }
            if (name === 'create_user_type') {
                const userType = String(args.p_user_type || '').trim();
                if (!userType) return { data: null, error: { message: 'Enter a role name.' } };
                const existing = database.user_type.find(item => item.user_type.toLowerCase() === userType.toLowerCase());
                if (existing) return { data: null, error: { message: 'That role already exists.' } };
                const id = `role-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
                database.user_type.push({ id, user_type: userType });
                database.role_permissions.push(...permissions.map(permission_key => ({
                    role_id: id, permission_key, is_allowed: false,
                })));
                persist();
                return { data: id, error: null };
            }
            if (name === 'get_assignable_staff') {
                return { data: database.staff_profiles.filter(profile => profile.station_ass === args.p_station_id), error: null };
            }
            if (name === 'create_patient_user_record') {
                const role = String(args.p_role || 'mother').toLowerCase();
                const type = database.user_type.find(item => item.user_type.toLowerCase() === role)
                    || { id: `role-${role.replace(/\s+/g, '-')}`, user_type: role };
                if (!database.user_type.some(item => item.id === type.id)) database.user_type.push(type);
                const user = database.users.find(item => item.id === args.p_user_id);
                if (user) Object.assign(user, { email_address: args.p_email, usertype: type.id });
                else database.users.push({ id: args.p_user_id, email_address: args.p_email, usertype: type.id, is_archived: false, is_deactivated: false });
                persist();
                return { data: null, error: null };
            }
            if (name === 'set_patient_account_status' || name === 'set_staff_account_status') {
                const user = database.users.find(item =>
                    item.id === (args.p_patient_id || args.p_user_id || args.p_staff_id)
                );
                if (!user) return { data: null, error: { message: 'Demo account was not found.' } };
                if (args.p_is_archived != null) user.is_archived = args.p_is_archived;
                if (args.p_is_deactivated != null) user.is_deactivated = args.p_is_deactivated;
                persist();
                return { data: null, error: null };
            }
            if (name === 'set_patient_station') {
                const patient = database.patient_basic_info.find(item => item.id === args.p_patient_id);
                if (!patient) return { data: null, error: { message: 'Demo patient was not found.' } };
                patient.station_ass = args.p_station_id;
                persist();
                return { data: null, error: null };
            }
            if (name === 'assign_prenatal_visit') {
                const visit = database.prenatal_visits.find(item => item.id === args.p_visit_id);
                if (!visit) return { data: null, error: { message: 'Demo visit was not found.' } };
                Object.assign(visit, { assigned_staff: args.p_assigned_staff, assigned_station: args.p_assigned_station });
                persist();
                return { data: visit, error: null };
            }
            if (name === 'assign_patient_prenatal_staff') {
                database.prenatal_visits.filter(item => item.patient_id === args.p_patient_id && item.status === 'Scheduled')
                    .forEach(item => { item.assigned_staff = args.p_assigned_staff; });
                persist();
                return { data: true, error: null };
            }
            if (name === 'complete_prenatal_visit') {
                const visit = database.prenatal_visits.find(item => item.id === args.p_visit_id);
                if (!visit) return { data: null, error: { message: 'Demo visit was not found.' } };
                Object.assign(visit, args.p_payload || {}, { station_ass: args.p_actual_station || visit.station_ass });
                persist();
                return { data: { ...visit }, error: null };
            }
            if (name === 'cancel_future_scheduled_visit') {
                const table = args.p_visit_kind === 'prenatal' ? 'prenatal_visits'
                    : args.p_visit_kind === 'postpartum' ? 'postpartum_visits' : 'vaccinations';
                const visit = database[table].find(item => item.id === args.p_visit_id);
                if (!visit) return { data: null, error: { message: 'Demo visit was not found.' } };
                visit.status = 'Cancelled';
                persist();
                return { data: null, error: null };
            }
            if (name === 'rebalance_prenatal_visits') {
                for (const scheduled of args.p_schedule || []) {
                    const visit = database.prenatal_visits.find(item => item.id === scheduled.id);
                    if (!visit) continue;
                    Object.assign(visit, {
                        status: scheduled.status,
                        visit_number: scheduled.visitNumber ?? visit.visit_number,
                        visit_date: scheduled.date ?? visit.visit_date,
                        gestational_age: scheduled.week ?? visit.gestational_age,
                        trimester: scheduled.trimester ?? visit.trimester,
                        next_appt_date: scheduled.nextApptDate ?? null,
                    });
                }
                persist();
                return { data: true, error: null };
            }
            if (name === 'get_patient_email') {
                const user = database.users.find(item => item.id === args.p_patient_id);
                return { data: user?.email_address || null, error: null };
            }
            return { data: null, error: { message: `The "${name}" service is not available in local demo mode.` } };
        },
        simulations: {
            async invoke(name, { body = {} } = {}) {
                if (name === 'password-reset') {
                    return { data: { message: 'Password reset is simulated in this demo.', demo: true }, error: null };
                }
                if (name === 'gemini-chat') {
                    const message = String(body.message || '').toLowerCase();
                    const response = message.includes('appointment')
                        ? 'Your demo account has prenatal and postpartum visits in its appointment list. Open Appointments to review or reschedule sample visits.'
                        : message.includes('vaccine') || message.includes('vaccination')
                            ? 'Your sample vaccination schedule is available in Vaccines & Supplements. This information is fictional and for demonstration only.'
                            : message.includes('pain') || message.includes('bleeding') || message.includes('emergency')
                                ? 'This demo cannot provide medical advice. For urgent symptoms, contact your local health center or emergency services.'
                                : 'I am the local DasMom demo assistant. I can help you find sample appointments, vaccination records, and pregnancy tips in this demo.';
                    return { data: { response, demo: true }, error: null };
                }
                if ((name === 'create-mother' && !body.action) || name === 'create-staff') {
                    const email = String(body.email || '').trim().toLowerCase();
                    if (!email) return { data: null, error: { message: 'Email is required.' } };
                    if (database.demo_accounts.some(account => account.email === email)) {
                        return { data: null, error: { message: 'Email already exists.', context: { json: async () => ({ code: 'EMAIL_ALREADY_EXISTS' }) } } };
                    }
                    const id = `demo-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
                    const roleName = name === 'create-staff' ? String(body.role || 'station staff') : 'mother';
                    const role = database.user_type.find(item => item.user_type.toLowerCase() === roleName.toLowerCase())
                        || { id: `role-${roleName.toLowerCase().replace(/\s+/g, '-')}`, user_type: roleName };
                    if (!database.user_type.some(item => item.id === role.id)) database.user_type.push(role);
                    database.demo_accounts.push({ id, email, password: body.password || 'mother123!' });
                    database.users.push({ id, email_address: email, usertype: role.id, is_archived: false, is_deactivated: false });
                    if (name === 'create-staff') {
                        database.staff_profiles.push({ id, full_name: body.fullName || email.split('@')[0], station_ass: body.stationId || '' });
                    }
                    persist();
                    return { data: { userId: id }, error: null };
                }
                if (name === 'google-account-check') return { data: { success: true, demo: true }, error: null };
                if (name === 'create-mother' && body.action) {
                    return { data: { success: true, emailSent: true, demo: true }, error: null };
                }
                if ([
                    'mother-welcome',
                    'visit-scheduled-email',
                    'visit-reschedule-email',
                    'postpartum-delivery-email',
                ].includes(name)) {
                    return { data: { success: true, emailSent: true, demo: true }, error: null };
                }
                return { data: null, error: { message: `The "${name}" service is unavailable in the local demo.` } };
            },
        },
        channel() { return channel; },
        removeChannel() { return Promise.resolve('ok'); },
        storage: {
            from(bucket) {
                const readFiles = () => {
                    if (typeof localStorage === 'undefined') return {};
                    try { return JSON.parse(localStorage.getItem(FILES_KEY) || '{}'); }
                    catch (error) {
                        console.warn('Demo files could not be loaded from browser storage.', error);
                        return {};
                    }
                };
                const writeFiles = files => {
                    if (typeof localStorage === 'undefined') throw new Error('Browser storage is unavailable.');
                    localStorage.setItem(FILES_KEY, JSON.stringify(files));
                };
                const fileKey = path => `${bucket}/${path}`;
                const fileToDataUrl = file => new Promise((resolve, reject) => {
                    if (!(file instanceof Blob) || typeof FileReader === 'undefined') {
                        reject(new Error('Choose a valid image file to store in this browser.'));
                        return;
                    }
                    const reader = new FileReader();
                    reader.onerror = () => reject(new Error('The selected demo file could not be read.'));
                    reader.onload = () => resolve(reader.result);
                    reader.readAsDataURL(file);
                });
                const dataUrlToBlob = dataUrl => {
                    const [metadata, encoded] = String(dataUrl).split(',');
                    const mimeType = metadata.match(/data:([^;]+)/)?.[1] || 'application/octet-stream';
                    const binary = atob(encoded || '');
                    const bytes = Uint8Array.from(binary, character => character.charCodeAt(0));
                    return new Blob([bytes], { type: mimeType });
                };
                return {
                    async upload(path, file, options = {}) {
                        try {
                            const key = fileKey(path || file?.name);
                            const files = readFiles();
                            if (files[key] && options.upsert !== true) {
                                return { data: null, error: { message: 'A demo file with this name already exists.' } };
                            }
                            const dataUrl = await fileToDataUrl(file);
                            files[key] = dataUrl;
                            writeFiles(files);
                            return { data: { path: path || file.name }, error: null };
                        } catch (error) {
                            return { data: null, error };
                        }
                    },
                    async download(path) {
                        const dataUrl = readFiles()[fileKey(path)];
                        return dataUrl
                            ? { data: dataUrlToBlob(dataUrl), error: null }
                            : { data: null, error: { message: 'This demo file is no longer available in browser storage.' } };
                    },
                    async remove(paths) {
                        const files = readFiles();
                        for (const path of paths || []) delete files[fileKey(path)];
                        try {
                            writeFiles(files);
                            return { data: paths || [], error: null };
                        } catch (error) {
                            return { data: null, error };
                        }
                    },
                    async createSignedUrl(path) {
                        const dataUrl = readFiles()[fileKey(path)];
                        return dataUrl
                            ? { data: { signedUrl: dataUrl }, error: null }
                            : { data: null, error: { message: 'This demo file is no longer available in browser storage.' } };
                    },
                    getPublicUrl(path) { return { data: { publicUrl: readFiles()[fileKey(path)] || '' } }; },
                };
            },
        },
    };
};
