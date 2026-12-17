import type { AirlineGroup } from '../data/airlines';
import type { FlightDirection, FlightScheduleItem, FlightStatus } from '../data/flights';

export interface FlightFilterOptions {
  direction: FlightDirection;
  group: 'all' | AirlineGroup;
  query: string;
}

export function filterFlights(
  flights: FlightScheduleItem[],
  options: FlightFilterOptions,
): FlightScheduleItem[] {
  const normalizedQuery = options.query.trim().toLowerCase();

  return flights.filter((flight) => {
    if (flight.direction !== options.direction) {
      return false;
    }

    if (options.group !== 'all' && flight.group !== options.group) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = [
      flight.flightNumber,
      flight.airlineName,
      flight.airlineCode,
      flight.city,
      flight.airportCode,
      flight.gateOrBelt,
      flight.status,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}

export interface FlightStatusSummary {
  total: number;
  activeOrOnTime: number;
  delayedOrCancelled: number;
}

export function summarizeFlights(flights: FlightScheduleItem[]): FlightStatusSummary {
  let activeOrOnTime = 0;
  let delayedOrCancelled = 0;

  for (const flight of flights) {
    if (flight.status === 'On Time' || flight.status === 'Boarding') {
      activeOrOnTime += 1;
    } else if (flight.status === 'Delayed' || flight.status === 'Cancelled') {
      delayedOrCancelled += 1;
    }
  }

  return {
    total: flights.length,
    activeOrOnTime,
    delayedOrCancelled,
  };
}

export function getFlightStatusTone(status: FlightStatus): 'ok' | 'warn' | 'neutral' {
  switch (status) {
    case 'On Time':
    case 'Boarding':
      return 'ok';
    case 'Delayed':
    case 'Cancelled':
      return 'warn';
    case 'Scheduled':
    case 'Departed':
    case 'Landed':
    default:
      return 'neutral';
  }
}
