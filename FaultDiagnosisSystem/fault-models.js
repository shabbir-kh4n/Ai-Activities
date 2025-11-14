/**
 * Fault Models and System Rules
 * Defines the knowledge base for fault diagnosis
 */

// Available symptoms that can be observed
const AVAILABLE_SYMPTOMS = [
    { id: 'engine_wont_start', label: 'Engine Won\'t Start', category: 'Engine' },
    { id: 'engine_overheating', label: 'Engine Overheating', category: 'Engine' },
    { id: 'strange_noises', label: 'Strange Noises', category: 'Engine' },
    { id: 'smoke_from_engine', label: 'Smoke from Engine', category: 'Engine' },
    { id: 'poor_acceleration', label: 'Poor Acceleration', category: 'Performance' },
    { id: 'high_fuel_consumption', label: 'High Fuel Consumption', category: 'Performance' },
    { id: 'battery_light_on', label: 'Battery Light On', category: 'Electrical' },
    { id: 'dim_headlights', label: 'Dim Headlights', category: 'Electrical' },
    { id: 'check_engine_light', label: 'Check Engine Light', category: 'Electrical' },
    { id: 'temperature_gauge_high', label: 'Temperature Gauge High', category: 'Cooling' },
    { id: 'coolant_level_low', label: 'Coolant Level Low', category: 'Cooling' },
    { id: 'oil_pressure_low', label: 'Oil Pressure Low', category: 'Lubrication' },
    { id: 'oil_level_low', label: 'Oil Level Low', category: 'Lubrication' },
    { id: 'rough_idle', label: 'Rough Idle', category: 'Performance' },
    { id: 'starter_clicks', label: 'Starter Clicks', category: 'Electrical' },
    { id: 'fuel_smell', label: 'Fuel Smell', category: 'Fuel' },
    { id: 'brake_warning_light', label: 'Brake Warning Light', category: 'Brakes' },
    { id: 'spongy_brakes', label: 'Spongy Brakes', category: 'Brakes' }
];

// Fault diagnosis rules using logic
const FAULT_RULES = [
    // Battery-related faults
    {
        conditions: ['engine_wont_start', 'starter_clicks'],
        conclusion: 'dead_battery',
        description: 'IF engine won\'t start AND starter clicks THEN battery is dead'
    },
    {
        conditions: ['battery_light_on', 'dim_headlights'],
        conclusion: 'weak_battery',
        description: 'IF battery light on AND headlights are dim THEN battery is weak'
    },
    {
        conditions: ['engine_wont_start', 'dim_headlights'],
        conclusion: 'battery_issue',
        description: 'IF engine won\'t start AND headlights dim THEN battery issue'
    },

    // Alternator faults
    {
        conditions: ['battery_light_on', 'weak_battery'],
        conclusion: 'faulty_alternator',
        description: 'IF battery light on AND battery is weak THEN alternator is faulty'
    },
    {
        conditions: ['dim_headlights', 'battery_light_on'],
        conclusion: 'charging_system_fault',
        description: 'IF headlights dim AND battery light on THEN charging system fault'
    },

    // Cooling system faults
    {
        conditions: ['engine_overheating', 'temperature_gauge_high'],
        conclusion: 'cooling_system_fault',
        description: 'IF engine overheating AND temperature gauge high THEN cooling system fault'
    },
    {
        conditions: ['cooling_system_fault', 'coolant_level_low'],
        conclusion: 'coolant_leak',
        description: 'IF cooling system fault AND coolant level low THEN coolant leak'
    },
    {
        conditions: ['engine_overheating', 'coolant_level_low'],
        conclusion: 'radiator_problem',
        description: 'IF engine overheating AND coolant low THEN radiator problem'
    },
    {
        conditions: ['temperature_gauge_high', 'smoke_from_engine'],
        conclusion: 'overheating_critical',
        description: 'IF temperature high AND smoke from engine THEN critical overheating'
    },

    // Fuel system faults
    {
        conditions: ['poor_acceleration', 'high_fuel_consumption'],
        conclusion: 'fuel_system_issue',
        description: 'IF poor acceleration AND high fuel consumption THEN fuel system issue'
    },
    {
        conditions: ['engine_wont_start', 'fuel_smell'],
        conclusion: 'flooded_engine',
        description: 'IF engine won\'t start AND fuel smell THEN engine is flooded'
    },
    {
        conditions: ['check_engine_light', 'poor_acceleration'],
        conclusion: 'fuel_injector_fault',
        description: 'IF check engine light AND poor acceleration THEN fuel injector fault'
    },

    // Oil/Lubrication faults
    {
        conditions: ['oil_pressure_low', 'oil_level_low'],
        conclusion: 'oil_leak',
        description: 'IF oil pressure low AND oil level low THEN oil leak'
    },
    {
        conditions: ['strange_noises', 'oil_pressure_low'],
        conclusion: 'oil_pump_failure',
        description: 'IF strange noises AND oil pressure low THEN oil pump failure'
    },
    {
        conditions: ['engine_overheating', 'oil_level_low'],
        conclusion: 'insufficient_lubrication',
        description: 'IF engine overheating AND oil level low THEN insufficient lubrication'
    },

    // Ignition system faults
    {
        conditions: ['engine_wont_start', 'check_engine_light'],
        conclusion: 'ignition_system_fault',
        description: 'IF engine won\'t start AND check engine light THEN ignition system fault'
    },
    {
        conditions: ['rough_idle', 'poor_acceleration'],
        conclusion: 'spark_plug_issue',
        description: 'IF rough idle AND poor acceleration THEN spark plug issue'
    },
    {
        conditions: ['rough_idle', 'check_engine_light'],
        conclusion: 'misfire_detected',
        description: 'IF rough idle AND check engine light THEN misfire detected'
    },

    // Brake system faults
    {
        conditions: ['brake_warning_light', 'spongy_brakes'],
        conclusion: 'brake_fluid_low',
        description: 'IF brake warning light AND spongy brakes THEN brake fluid low'
    },
    {
        conditions: ['spongy_brakes'],
        conclusion: 'air_in_brake_lines',
        description: 'IF spongy brakes THEN air in brake lines'
    },

    // Composite faults (derived from other conclusions)
    {
        conditions: ['dead_battery', 'battery_issue'],
        conclusion: 'electrical_system_failure',
        description: 'IF dead battery AND battery issue THEN electrical system failure'
    },
    {
        conditions: ['coolant_leak', 'radiator_problem'],
        conclusion: 'cooling_system_critical',
        description: 'IF coolant leak AND radiator problem THEN critical cooling failure'
    },
    {
        conditions: ['oil_leak', 'oil_pump_failure'],
        conclusion: 'lubrication_system_failure',
        description: 'IF oil leak AND oil pump failure THEN lubrication system failure'
    },
    {
        conditions: ['fuel_injector_fault', 'fuel_system_issue'],
        conclusion: 'fuel_delivery_failure',
        description: 'IF fuel injector fault AND fuel system issue THEN fuel delivery failure'
    }
];

// Possible fault conclusions (goals for backward chaining)
const POSSIBLE_FAULTS = [
    'dead_battery',
    'weak_battery',
    'battery_issue',
    'faulty_alternator',
    'charging_system_fault',
    'cooling_system_fault',
    'coolant_leak',
    'radiator_problem',
    'overheating_critical',
    'fuel_system_issue',
    'flooded_engine',
    'fuel_injector_fault',
    'oil_leak',
    'oil_pump_failure',
    'insufficient_lubrication',
    'ignition_system_fault',
    'spark_plug_issue',
    'misfire_detected',
    'brake_fluid_low',
    'air_in_brake_lines',
    'electrical_system_failure',
    'cooling_system_critical',
    'lubrication_system_failure',
    'fuel_delivery_failure'
];

// Fault descriptions and recommended actions
const FAULT_DESCRIPTIONS = {
    'dead_battery': {
        description: 'The battery has no charge and cannot start the vehicle',
        severity: 'high',
        actions: ['Jump start the vehicle', 'Replace the battery', 'Check for parasitic drain']
    },
    'weak_battery': {
        description: 'Battery charge is low but not completely dead',
        severity: 'medium',
        actions: ['Charge the battery', 'Test battery health', 'Check alternator output']
    },
    'battery_issue': {
        description: 'General battery problem affecting vehicle start',
        severity: 'high',
        actions: ['Test battery voltage', 'Check battery terminals', 'Inspect for corrosion']
    },
    'faulty_alternator': {
        description: 'Alternator not charging the battery properly',
        severity: 'high',
        actions: ['Test alternator output', 'Replace alternator', 'Check belt tension']
    },
    'charging_system_fault': {
        description: 'Problem with the vehicle\'s charging system',
        severity: 'high',
        actions: ['Diagnose charging system', 'Check alternator and battery', 'Inspect wiring']
    },
    'cooling_system_fault': {
        description: 'Issue with engine cooling system',
        severity: 'high',
        actions: ['Check coolant level', 'Inspect radiator', 'Test thermostat']
    },
    'coolant_leak': {
        description: 'Coolant is leaking from the system',
        severity: 'critical',
        actions: ['Locate leak source', 'Repair leak', 'Refill coolant', 'Pressure test system']
    },
    'radiator_problem': {
        description: 'Radiator not cooling effectively',
        severity: 'high',
        actions: ['Flush radiator', 'Check for blockages', 'Replace if necessary']
    },
    'overheating_critical': {
        description: 'Engine is critically overheating',
        severity: 'critical',
        actions: ['Stop engine immediately', 'Let engine cool', 'Check coolant', 'Tow to mechanic']
    },
    'fuel_system_issue': {
        description: 'Problem with fuel delivery or consumption',
        severity: 'medium',
        actions: ['Check fuel filter', 'Test fuel pump', 'Inspect fuel lines']
    },
    'flooded_engine': {
        description: 'Too much fuel in combustion chamber',
        severity: 'medium',
        actions: ['Wait 10 minutes', 'Try starting with gas pedal pressed', 'Check spark plugs']
    },
    'fuel_injector_fault': {
        description: 'Fuel injectors not working properly',
        severity: 'medium',
        actions: ['Clean fuel injectors', 'Test injector spray pattern', 'Replace faulty injectors']
    },
    'oil_leak': {
        description: 'Engine oil is leaking',
        severity: 'high',
        actions: ['Locate leak source', 'Replace gaskets/seals', 'Add oil', 'Monitor oil level']
    },
    'oil_pump_failure': {
        description: 'Oil pump not circulating oil properly',
        severity: 'critical',
        actions: ['Do not run engine', 'Replace oil pump', 'Check for engine damage']
    },
    'insufficient_lubrication': {
        description: 'Engine not getting enough oil',
        severity: 'critical',
        actions: ['Stop engine', 'Add oil immediately', 'Check for leaks', 'Tow to mechanic']
    },
    'ignition_system_fault': {
        description: 'Problem with ignition system',
        severity: 'high',
        actions: ['Check spark plugs', 'Test ignition coil', 'Inspect wiring']
    },
    'spark_plug_issue': {
        description: 'Spark plugs worn or faulty',
        severity: 'medium',
        actions: ['Inspect spark plugs', 'Clean or replace plugs', 'Check plug gap']
    },
    'misfire_detected': {
        description: 'Engine cylinder misfiring',
        severity: 'medium',
        actions: ['Scan for error codes', 'Check spark plugs', 'Test ignition coils']
    },
    'brake_fluid_low': {
        description: 'Brake fluid level is low',
        severity: 'critical',
        actions: ['Add brake fluid', 'Check for leaks', 'Inspect brake pads', 'Do not drive']
    },
    'air_in_brake_lines': {
        description: 'Air trapped in brake hydraulic system',
        severity: 'high',
        actions: ['Bleed brake lines', 'Check for leaks', 'Test brake pressure']
    },
    'electrical_system_failure': {
        description: 'Major electrical system failure',
        severity: 'critical',
        actions: ['Full electrical diagnosis', 'Check battery and alternator', 'Inspect wiring harness']
    },
    'cooling_system_critical': {
        description: 'Critical cooling system failure',
        severity: 'critical',
        actions: ['Do not operate vehicle', 'Complete cooling system overhaul', 'Tow to mechanic']
    },
    'lubrication_system_failure': {
        description: 'Complete lubrication system failure',
        severity: 'critical',
        actions: ['Do not start engine', 'Complete oil system repair', 'Check for engine damage']
    },
    'fuel_delivery_failure': {
        description: 'Fuel not being delivered to engine properly',
        severity: 'high',
        actions: ['Replace fuel pump', 'Clean injectors', 'Replace fuel filter']
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        AVAILABLE_SYMPTOMS,
        FAULT_RULES,
        POSSIBLE_FAULTS,
        FAULT_DESCRIPTIONS
    };
}
