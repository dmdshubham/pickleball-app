import { Color } from '@constants/common';
import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

const HomeFeed = () => {
  return (
    <View style={styles.container}>
      <Text>Welcome to the Home Screen!</Text>
      <Button title="Logout"/>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor:Color.black
  },
});

export default HomeFeed;
