import { configureStore } from '@reduxjs/toolkit';
import courtsSlice  from '../reducers/courtsSlice';
import Reactotron from '../../../ReactotronConfig';

const store = configureStore({
  reducer: {
    courts: courtsSlice,
  },
  enhancers: (getDefaultEnhancers) => {
    return __DEV__
      ? getDefaultEnhancers().concat(Reactotron.createEnhancer())
      : getDefaultEnhancers();
  },
  devTools: true
});

export default store;
