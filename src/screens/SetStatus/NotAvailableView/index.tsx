import NotPlaying from '@assets/images/notPlaying';
import AdView from '@components/AdView';
import { Color, Fonts, FontSizes, Height, Spacing } from '@constants/common';
import { Labels } from '@constants/labels';
import globalStyles from '@styles/globalStyles';
import React from 'react';
import { ScrollView, View } from 'react-native';
import { styles } from './styles';
import { NotAvailableViewProps } from './types';
import Text from '@components/Text';
import HomeAdBanner from '@screens/HomeFeed/HomeAdBanner';
import { useTheme } from '@styles/theme/ThemeProvider';

const NotAvailableView = ({ adData }: NotAvailableViewProps) => {
  const { theme } = useTheme();
  return (
    <ScrollView style={globalStyles.flex1}>
      <View style={styles.notPlaying}>
        {adData && adData.image_url ? (
          <AdView
            url={adData?.redirect_url}
            imageUrl={adData?.image_url}
            height={Height.height200}
            width={Height.height300}
          />
        ) : (
          <>
            <NotPlaying />
            <Text
              content={'Labels.setStatus.You_Not_Looking'}
              fontFamily={Fonts.workSansRegular}
              fontSize={FontSizes.fontMedium1}
              style={[
                styles.youNotLooking,
                !theme.dark ? { color: Color.greyDim } : null,
              ]}
            />
            <View style={styles.addBanner}>
              <HomeAdBanner />
            </View>
          </>
        )}
      </View>
    </ScrollView>
  );
};

export default NotAvailableView;
