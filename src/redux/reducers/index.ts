// src/store/rootReducer.js
import { combineReducers } from '@reduxjs/toolkit';
import courtsSlice from './courtsSlice';
import authSlice from './authSlice';
import signupSlice from './signupSlice';
import validEmailSlice from './validEmailSlice';
import profileSlice from './profileSlice';

const rootReducer = combineReducers({
  courts: courtsSlice,
  login: authSlice,
  signup: signupSlice,
  validEmail: validEmailSlice,
  profileSlice: profileSlice,
});

export default rootReducer;
