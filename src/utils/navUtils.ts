import {
  createNavigationContainerRef,
  CommonActions,
  ParamListBase,
} from '@react-navigation/native';
import { StackActions } from '@react-navigation/routers';
import { useDispatch } from 'react-redux';
import { removeToken } from './storageUtils';
import { removeUserToken } from '@redux/reducers/authStackSlice';
import { unAuthUser } from '@redux/reducers/authRoles';
import { removeAuthData } from '@redux/reducers/authSlice';
import { clearUserState } from '@screens/PersonalInfo/reducers/getUserDetailsSlice';
import { persistor } from '@redux/store';
import { resetGameInfoData } from '@redux/reducers/getGameInfoSlice';
import { clearfavCourtState } from '@redux/reducers/getFavCourtLocationSlice';
import { resetState } from '@redux/reducers/emailVerificationSlice';
import { ActionType } from '@constants/common';

export const navigationRef = createNavigationContainerRef<ParamListBase>();
const dispatch = useDispatch();

export function navigate(name: string, params?: object) {
  if (navigationRef.isReady()) {
    navigationRef.navigate(name, params);
  }
}

export function goBack() {
  if (navigationRef.isReady() && navigationRef.canGoBack()) {
    navigationRef.goBack();
  }
}

export function reset(name: string, params?: object) {
  if (navigationRef.isReady()) {
    navigationRef.dispatch(
      CommonActions.reset({
        index: 1,
        routes: [{ name, params }],
      }),
    );
  }
}

export function replace(name: string, params?: object) {
  if (navigationRef.isReady()) {
    navigationRef.dispatch(StackActions.replace(name, params));
  }
}

export function push(name: string, params?: object) {
  if (navigationRef.isReady()) {
    navigationRef.dispatch(StackActions.push(name, params));
  }
}

export function pop(count: number = 1) {
  if (navigationRef.isReady()) {
    navigationRef.dispatch(StackActions.pop(count));
  }
}

export function popToTop() {
  if (navigationRef.isReady()) {
    navigationRef.dispatch(StackActions.popToTop());
  }
}

export function logoutUser() {
  removeToken();
  dispatch(removeUserToken());
  dispatch(unAuthUser());
  dispatch(removeAuthData());
  dispatch(clearUserState());
  dispatch(resetState());
  dispatch(resetGameInfoData());
  dispatch(clearfavCourtState());
  persistor.purge();
  dispatch({ type: ActionType.LOGOUT });
}
export default {
  navigate,
  goBack,
  reset,
  replace,
  push,
  pop,
  popToTop,
};
