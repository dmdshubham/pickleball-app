import BackgroundGeolocation from 'react-native-background-geolocation';

// TODO: just for the testing purpose i have added consoles and static values, 
// will remove it with actual implemntations
export const configureBackgroundGeolocation = () => {
  // Configure BackgroundGeolocation
  BackgroundGeolocation.ready({
    desiredAccuracy: BackgroundGeolocation.DESIRED_ACCURACY_HIGH,
    distanceFilter: 10,
    stopOnTerminate: false,
    startOnBoot: true,
  });

  // THis will Start BackgroundGeolocation
  const startTimeout = setTimeout(() => {
    BackgroundGeolocation.start();
    //console.log('BackgroundGeolocation started');
  }, 10000);

  // This is to Stop BackgroundGeolocation
  const stopTimeout = setTimeout(() => {
    BackgroundGeolocation.stop();
    // console.log('BackgroundGeolocation stopped');
  }, 20000);

  // this clears timeouts
  return () => {
    clearTimeout(startTimeout);
    clearTimeout(stopTimeout);
  };
};
