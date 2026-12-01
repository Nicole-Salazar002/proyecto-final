import { parseDateTime, rangesOverlap } from "./dates";

export const BLOCKING_STATUSES = ["approved", "in_progress"];

export function isBlockingOrder(order) {
  return BLOCKING_STATUSES.includes(order.status);
}

export function getOrderRange(order) {
  const start = parseDateTime(order.fromDate, order.fromTime);
  const end = parseDateTime(order.toDate, order.toTime);
  if (!start || !end) return null;
  return { start, end };
}

export function orderHasUnit(order, resourceId, unitId) {
  return order.items.some((item) => item.resourceId === resourceId && item.unitId === unitId);
}

export function getUnitAvailability(resource, unit, range, orders) {
  if (!unit) {
    return { available: false, reason: "missing" };
  }
  if (unit.status === "maintenance") {
    return { available: false, reason: "maintenance", unit };
  }
  if (unit.status === "damaged" || unit.status === "lost") {
    return { available: false, reason: "hidden", unit };
  }
  if (!range?.start || !range?.end) {
    return { available: false, reason: "invalid-range", unit };
  }
  const conflict = orders.find((order) => {
    if (!isBlockingOrder(order)) return false;
    if (!orderHasUnit(order, resource.id, unit.id)) return false;
    const other = getOrderRange(order);
    if (!other) return false;
    return rangesOverlap(range.start, range.end, other.start, other.end);
  });
  if (conflict) {
    return { available: false, reason: "reserved", unit, order: conflict };
  }
  return { available: true, reason: "available", unit };
}

export function getResourceAvailability(resource, range, orders, { includeHidden = false } = {}) {
  const units = resource.units
    .filter((unit) => includeHidden || (unit.status !== "damaged" && unit.status !== "lost"))
    .map((unit) => ({
      ...unit,
      availability: getUnitAvailability(resource, unit, range, orders),
    }));
  const available = units.filter((unit) => unit.availability.available);
  return {
    units,
    available,
    total: units.length,
    availableCount: available.length,
  };
}

export function isFacultyOnlyResource(resource, user) {
  return Boolean(resource.soloProfesores && user?.role === "student");
}

export function canUserBookResource(resource, user) {
  return !isFacultyOnlyResource(resource, user);
}

export function findApprovalConflicts(order, orders, resources) {
  const range = getOrderRange(order);
  if (!range) return [{ item: null, reason: "invalid-range" }];
  const conflicts = [];
  for (const item of order.items) {
    const resource = resources.find((candidate) => candidate.id === item.resourceId);
    const unit = resource?.units.find((candidate) => candidate.id === item.unitId);
    if (!resource || !unit) {
      conflicts.push({ item, reason: "missing" });
      continue;
    }
    if (unit.status !== "available") {
      conflicts.push({ item, reason: unit.status, unit });
      continue;
    }
    const conflict = orders.find((candidate) => {
      if (candidate.id === order.id) return false;
      if (!isBlockingOrder(candidate)) return false;
      if (!orderHasUnit(candidate, item.resourceId, item.unitId)) return false;
      const other = getOrderRange(candidate);
      if (!other) return false;
      return rangesOverlap(range.start, range.end, other.start, other.end);
    });
    if (conflict) {
      conflicts.push({ item, reason: "reserved", order: conflict, unit });
    }
  }
  return conflicts;
}

export function getResourceCurrentState(resource, orders) {
  const now = new Date();
  const current = orders.find((order) => {
    if (!isBlockingOrder(order)) return false;
    if (!order.items.some((item) => item.resourceId === resource.id)) return false;
    const range = getOrderRange(order);
    return range && range.start <= now && range.end >= now;
  });
  if (current) return "reserved";
  if (resource.units.some((unit) => unit.status === "maintenance")) return "maintenance";
  if (resource.units.every((unit) => unit.status === "damaged" || unit.status === "lost")) {
    return "hidden";
  }
  return "available";
}

export function getUnitReservations(resourceId, unitId, orders) {
  return orders
    .filter((order) => isBlockingOrder(order) && orderHasUnit(order, resourceId, unitId))
    .sort((a, b) => `${a.fromDate}T${a.fromTime}`.localeCompare(`${b.fromDate}T${b.fromTime}`));
}
