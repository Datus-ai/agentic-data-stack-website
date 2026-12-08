"""Rebuild public teaching snapshots via DOSI; never query modeled tables directly.

Usage: python3 scripts/build-ontology-example.py --demo-root /path/to/lakeshore-retail-dosi-demo
Only bundled fictional DuckDB data is used. No connection profiles are read.
"""
import argparse
import hashlib
import json
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
READING_WINDOW = "RefrigerationReading.observed_at >= '2026-08-28 18:00:00' AND RefrigerationReading.observed_at < '2026-08-28 20:00:00'"
SPECS = {
    'stock-low': ('BelowSafetyStockPosition', ['stocked_at.id', 'stocked_at.name', 'for_product.name', 'on_hand_quantity', 'safety_stock_quantity', 'snapshot_at'], 'stocked_at.id', None),
    'stock-all': ('InventoryPosition', ['stocked_at.id', 'stocked_at.name', 'for_product.name', 'on_hand_quantity', 'safety_stock_quantity', 'snapshot_at'], 'stocked_at.id', None),
    'shipment-destination': ('Shipment', ['id', 'delivers_to.id', 'delivers_to.name', 'contains_product.name', 'scheduled_arrival', 'estimated_arrival'], 'delivers_to.id', None),
    'shipment-origin': ('Shipment', ['id', 'originates_at.id', 'originates_at.name', 'contains_product.name', 'scheduled_arrival', 'estimated_arrival'], 'originates_at.id', None),
    'reading-above': ('RefrigerationReading', ['id', 'observed_on.operates_at.id', 'observed_on.operates_at.name', 'observed_on.id', 'temperature_c', 'observed_on.maximum_safe_temp_c', 'observed_at'], 'observed_on.operates_at.id', READING_WINDOW+' AND RefrigerationReading.temperature_c > RefrigerationReading.observed_on.maximum_safe_temp_c'),
    'reading-all': ('RefrigerationReading', ['id', 'observed_on.operates_at.id', 'observed_on.operates_at.name', 'observed_on.id', 'temperature_c', 'observed_on.maximum_safe_temp_c', 'observed_at'], 'observed_on.operates_at.id', READING_WINDOW),
}

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--demo-root', required=True, type=Path)
    args = parser.parse_args()
    demo = args.demo_root.resolve()
    def run(parts):
        completed = subprocess.run(['dosi', *parts, '--model', str(demo/'dosi'), '--format', 'json'], capture_output=True, text=True, check=True)
        return json.loads(completed.stdout)
    validation = run(['validate'])
    assert not validation['issues'] and not validation['compile_errors']
    locations = run(['select', '--from', 'Location', '--fields', 'Location.id,Location.name', '--db', str(demo/'warehouse/lakeshore_retail.duckdb'), '--execute'])['rows']
    views = {}
    copy = json.loads((ROOT/'content/ontology-example-views.json').read_text())
    for key, (concept, fields, location, predicate) in SPECS.items():
        requests = {}
        for place in [{'location_id':'all', 'name':'All locations'}, *locations]:
            parts = ['select', '--from', concept, '--fields', ','.join(concept+'.'+field for field in fields), '--limit', '10000']
            predicates = [predicate] if predicate else []
            if place['location_id'] != 'all':
                assert place['location_id'].replace('-', '').isalnum()
                predicates.append(concept+'.'+location+" = '"+place['location_id']+"'")
            if predicates:
                parts += ['--where', ' AND '.join('('+p+')' for p in predicates)]
            answer = run([*parts, '--db', str(demo/'warehouse/lakeshore_retail.duckdb'), '--execute'])
            assert not answer['warnings'], answer['warnings']
            # Store the actual generated SQL and output columns; the browser never recompiles it.
            requests[place['location_id']] = {'rows': answer['rows'], 'sql': answer['sql'], 'request': parts, 'columns': list(answer['rows'][0]) if answer['rows'] else []}
        views[key] = {**copy[key], 'concept':concept, 'fields':[concept+'.'+field for field in fields], 'locationPath':concept+'.'+location, 'predicate':predicate, 'snapshots':requests}
    metrics = run(['query', '--metrics', 'below_safety_stock_positions,inventory_shortfall_units', '--db', str(demo/'warehouse/lakeshore_retail.duckdb'), '--execute'])
    low = views['stock-low']['snapshots']['all']['rows']
    assert len(low) == metrics['rows'][0]['below_safety_stock_positions'] == 3
    assert sum(row['safety_stock_quantity']-row['on_hand_quantity'] for row in low) == metrics['rows'][0]['inventory_shortfall_units'] == 35
    telemetry = run(['query', '--metrics', 'telemetry_reading_count', '--context-filter', "refrigeration_telemetry.timestamp >= '2026-08-28 18:00:00' AND refrigeration_telemetry.timestamp < '2026-08-28 20:00:00'", '--db', str(demo/'warehouse/lakeshore_retail.duckdb'), '--execute'])
    assert len(views['reading-all']['snapshots']['all']['rows']) == telemetry['rows'][0]['telemetry_reading_count']
    provenance = {str(p.relative_to(demo)): hashlib.sha256(p.read_bytes()).hexdigest() for p in [demo/'dosi/model.yaml', demo/'dosi/ontology.yaml', demo/'dosi/mapping.yaml', demo/'warehouse/lakeshore_retail.duckdb']}
    payload = {'schemaVersion':1, 'source':'Lakeshore Retail fictional sample', 'engine':subprocess.check_output(['dosi','--version'], text=True).strip(), 'sourceHashes':provenance, 'locations':locations, 'views':views, 'reconciliation':{'rows':metrics['rows'], 'sql':metrics['sql']}}
    (ROOT/'public/ontology-example-data.json').write_text(json.dumps(payload, ensure_ascii=False, indent=2)+'\n')
    license_dir = ROOT/'public/ontology-example-attribution'
    license_dir.mkdir(exist_ok=True)
    for name in ['LICENSE', 'SOURCE_LICENSE.txt']:
        (license_dir/name).write_bytes((demo/name).read_bytes())
    print('Validated 6 views,',sum(len(v['snapshots']) for v in views.values()),'DOSI snapshots; reconciled 3 low-stock records and 35 shortfall units.')

if __name__ == '__main__':
    main()
