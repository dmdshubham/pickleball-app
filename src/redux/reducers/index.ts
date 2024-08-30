import { combineReducers } from '@reduxjs/toolkit';
import courtsSlice from './courtsSlice';
import authSlice from './authSlice';
import signupSlice from './signupSlice';
import validEmailSlice from './validEmailSlice';
import profileSlice from './profileSlice';
import favCourtLocationSlice from './favCourtLocationSlice';
import getFavCourtLocationSlice from './getFavCourtLocationSlice';
import duprSlice from './duprSlice';
import gameInfoSlice from './gameInfoSlice';

const rootReducer = combineReducers({
  courts: courtsSlice,
  login: authSlice,
  signup: signupSlice,
  validEmail: validEmailSlice,
  profileSlice: profileSlice,
  favCourtLocation: favCourtLocationSlice,
  getFavCourtLocation: getFavCourtLocationSlice,
  duprSlice: duprSlice,
  gameInfoSlice: gameInfoSlice,
});

export default rootReducer;
