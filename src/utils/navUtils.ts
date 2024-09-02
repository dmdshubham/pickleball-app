import { createNavigationContainerRef, CommonActions, NavigationAction, ParamListBase } from '@react-navigation/native';
import { StackActions } from '@react-navigation/routers';

export const navigationRef = createNavigationContainerRef<ParamListBase>();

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
      })
    );
  }
}

export function replace(name: string, params?: object) {
  if (navigationRef.isReady()) {
    navigationRef.dispatch(
      StackActions.replace(name, params)
    );
  }
}

export function push(name: string, params?: object) {
  if (navigationRef.isReady()) {
    navigationRef.dispatch(
      StackActions.push(name, params)
    );
  }
}

export function pop(count: number = 1) {
  if (navigationRef.isReady()) {
    navigationRef.dispatch(
      StackActions.pop(count)
    );
  }
}

export function popToTop() {
  if (navigationRef.isReady()) {
    navigationRef.dispatch(
      StackActions.popToTop()
    );
  }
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
