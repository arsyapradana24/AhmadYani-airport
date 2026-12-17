import test from 'node:test';
import assert from 'node:assert/strict';
import { ILLUSTRATIVE_FLIGHTS } from '../data/flights';
import { filterFlights, getFlightStatusTone, summarizeFlights } from './flightFilters';

test('filterFlights filters by direction and airline group', () => {
  const departures = filterFlights(ILLUSTRATIVE_FLIGHTS, {
    direction: 'departure',
    group: 'all',
    query: '',
  });
  assert.ok(departures.length > 0);
  assert.ok(departures.every((f) => f.direction === 'departure'));

  const intlArrivals = filterFlights(ILLUSTRATIVE_FLIGHTS, {
    direction: 'arrival',
    group: 'international',
    query: '',
  });
  assert.ok(intlArrivals.length > 0);
  assert.ok(intlArrivals.every((f) => f.direction === 'arrival' && f.group === 'international'));
});

test('filterFlights matches flight number, airline name, or city code', () => {
  const ga = filterFlights(ILLUSTRATIVE_FLIGHTS, {
    direction: 'departure',
    group: 'all',
    query: 'GA 233',
  });
  assert.equal(ga.length, 1);
  assert.equal(ga[0].airlineCode, 'GA');

  const singapore = filterFlights(ILLUSTRATIVE_FLIGHTS, {
    direction: 'arrival',
    group: 'all',
    query: 'Changi',
  });
  assert.equal(singapore.length, 1);
  assert.equal(singapore[0].airlineName, 'Scoot');
});

test('summarizeFlights and getFlightStatusTone compute accurate statuses', () => {
  const summary = summarizeFlights(ILLUSTRATIVE_FLIGHTS);
  assert.equal(summary.total, ILLUSTRATIVE_FLIGHTS.length);
  assert.ok(summary.activeOrOnTime >= 1);
  assert.ok(summary.delayedOrCancelled >= 1);

  assert.equal(getFlightStatusTone('On Time'), 'ok');
  assert.equal(getFlightStatusTone('Boarding'), 'ok');
  assert.equal(getFlightStatusTone('Delayed'), 'warn');
  assert.equal(getFlightStatusTone('Cancelled'), 'warn');
  assert.equal(getFlightStatusTone('Scheduled'), 'neutral');
});
