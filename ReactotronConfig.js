import AsyncStorage from '@react-native-async-storage/async-storage'
import Reactotron from 'reactotron-react-native';
import { reactotronRedux } from 'reactotron-redux';

if (__DEV__) {
  Reactotron.setAsyncStorageHandler(AsyncStorage)
    .configure({ name: 'PBGO_APP'})
    .useReactNative()
    .use(reactotronRedux())
    .connect()
  console.tron = Reactotron;
}


export default Reactotron