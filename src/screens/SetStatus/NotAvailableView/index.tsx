import NotPlaying from '@assets/images/notPlaying';
import AdView from '@components/AdView';
import { Fonts, FontSizes } from '@constants/common';
import { Labels } from '@constants/labels';
import globalStyles from '@styles/globalStyles';
import React from 'react';
import { View, Text } from 'react-native';
import { styles } from './styles';

const NotAvailableView = ({ adData }) => {
  return (
    <View style={globalStyles.flex1}>
      <Text
        content={Labels.setStatus.You_Not_Looking}
        fontFamily={Fonts.workSansRegular}
        fontSize={FontSizes.fontMedium1}
        style={styles.youNotLooking}
      />
      <View style={styles.notPlaying}>
        {adData && adData.image_url ? (
          <AdView
            url={adData?.redirect_url}
            imageUrl={adData?.image_url}
            height={200}
            width={300}
          />
        ) : (
          <NotPlaying />
        )}
      </View>
    </View>
  );
};

export default NotAvailableView;
