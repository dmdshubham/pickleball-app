// src/store/rootReducer.js
import { combineReducers } from '@reduxjs/toolkit';
import courtsSlice from './courtsSlice';
import authSlice from './authSlice';

const rootReducer = combineReducers({
  courts: courtsSlice,
  login: authSlice,
});

export default rootReducer;
