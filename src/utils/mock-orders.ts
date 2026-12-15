import type { TOrder } from '@utils/types';

export const MOCK_PROFILE_ORDERS: TOrder[] = [
  {
    _id: 'mock-profile-order-1',
    ingredients: [
      '692889f16bf770001bfeb4cd',
      '692889f16bf770001bfeb4d3',
      '692889f16bf770001bfeb4d1',
      '692889f16bf770001bfeb4cd',
    ],
    status: 'created',
    name: 'Space флюоресцентный био-марсианский бургер',
    createdAt: '2026-12-14T17:10:00.000Z',
    updatedAt: '2026-12-14T17:10:00.000Z',
    number: 2779,
  },
  {
    _id: 'mock-profile-order-2',
    ingredients: [
      '692889f16bf770001bfeb4cc',
      '692889f16bf770001bfeb4d0',
      '692889f16bf770001bfeb4d2',
      '692889f16bf770001bfeb4cc',
    ],
    status: 'pending',
    name: 'Spicy краторный метеоритный бургер',
    createdAt: '2026-12-14T15:00:00.000Z',
    updatedAt: '2026-12-14T15:01:00.000Z',
    number: 2778,
  },
  {
    _id: 'mock-profile-order-3',
    ingredients: [
      '692889f16bf770001bfeb4cc',
      '692889f16bf770001bfeb4d6',
      '692889f16bf770001bfeb4d6',
      '692889f16bf770001bfeb4d7',
      '692889f16bf770001bfeb4d8',
      '692889f16bf770001bfeb4d9',
      '692889f16bf770001bfeb4da',
      '692889f16bf770001bfeb4cf',
      '692889f16bf770001bfeb4d4',
      '692889f16bf770001bfeb4cc',
    ],
    status: 'done',
    name: 'Традиционный-галактический астероидный бессмертный альфа-сахаридный экзо-плантаго фалленианский минеральный краторный бургер',
    createdAt: '2026-12-11T09:20:00.000Z',
    updatedAt: '2026-12-11T09:21:00.000Z',
    number: 2770,
  },
];
