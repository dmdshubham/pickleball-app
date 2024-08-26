import { configureStore } from '@reduxjs/toolkit';
import Reactotron from '../../../ReactotronConfig';
import rootReducer from '@redux/reducers';

const store = configureStore({
  reducer: {
    reducer: rootReducer,
  },
  enhancers: getDefaultEnhancers => {
    return __DEV__
      ? getDefaultEnhancers().concat(Reactotron.createEnhancer())
      : getDefaultEnhancers();
  },
  devTools: true,
});

export default store;
