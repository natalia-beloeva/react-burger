import { createAsyncThunk } from '@reduxjs/toolkit';

import { getOrder } from '@utils/api';

export const fetchOrder = createAsyncThunk('orderInfo/fetchOrder', getOrder);
