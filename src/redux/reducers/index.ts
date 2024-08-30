import { combineReducers } from '@reduxjs/toolkit';
import courtsSlice from './courtsSlice';
import authSlice from './authSlice';
import signupSlice from './signupSlice';
import validEmailSlice from './validEmailSlice';
import favCourtLocationSlice from './favCourtLocationSlice';
import getFavCourtLocationSlice from './getFavCourtLocationSlice';
import duprSlice from './duprSlice';

const rootReducer = combineReducers({
  courts: courtsSlice,
  login: authSlice,
  signup: signupSlice,
  validEmail: validEmailSlice,
  favCourtLocation: favCourtLocationSlice,
  getFavCourtLocation: getFavCourtLocationSlice,
  duprSlice: duprSlice
});

export default rootReducer;
