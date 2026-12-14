import { ORDER_NUMBER_LENGTH } from '@utils/constants';

export const formatOrderNumber = (orderNumber: number): string =>
  String(orderNumber).padStart(ORDER_NUMBER_LENGTH, '0');
