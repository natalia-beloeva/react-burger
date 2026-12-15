import { ORDER_STATUS_NAMES } from '@utils/constants';

import type { TOrder } from '@utils/types';

const isString = (value: unknown): value is string => typeof value === 'string';

const isDateString = (value: unknown): value is string =>
  isString(value) && !Number.isNaN(Date.parse(value));

export const isValidOrder = (value: unknown): value is TOrder => {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const order = value as Record<string, unknown>;

  return (
    isString(order._id) &&
    order._id !== '' &&
    typeof order.number === 'number' &&
    Number.isInteger(order.number) &&
    order.number > 0 &&
    isString(order.name) &&
    isString(order.status) &&
    Object.hasOwn(ORDER_STATUS_NAMES, order.status) &&
    Array.isArray(order.ingredients) &&
    order.ingredients.length > 0 &&
    order.ingredients.every(isString) &&
    isDateString(order.createdAt) &&
    isDateString(order.updatedAt)
  );
};
