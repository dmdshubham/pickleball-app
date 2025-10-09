import React from 'react';
import { Text, TouchableOpacity } from 'react-native';
import styles from '../styles';
import { Labels } from '@constants/labels';
import { openPickleballWebsite } from '@utils/authUtils';

const PoweredByPickleball = () => {
  return (
    <TouchableOpacity
      style={styles.footerContainer}
      onPress={openPickleballWebsite}>
      <Text style={styles.text}>
        {Labels.authentication.PoweredBy}{' '}
        <Text style={styles.pickleballText}>{Labels.authentication.PBCom}</Text>
      </Text>
    </TouchableOpacity>
  );
};

export default PoweredByPickleball;
