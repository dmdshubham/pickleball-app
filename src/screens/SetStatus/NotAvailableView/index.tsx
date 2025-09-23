import NotPlaying from '@assets/images/notPlaying';
import AdView from '@components/AdView';
import { Color, Fonts, FontSizes, HomeAdZoneId, } from '@constants/common';
import globalStyles from '@styles/globalStyles';
import React from 'react';
import { ScrollView, View } from 'react-native';
import { styles } from './styles';
import { NotAvailableViewProps } from './types';
import Text from '@components/Text';
import { useTheme } from '@styles/theme/ThemeProvider';
import { RootState } from '@redux/store';
import { useSelector } from 'react-redux';

const NotAvailableView = ({ adData }: NotAvailableViewProps) => {
  const { theme } = useTheme();
  const { userData } = useSelector(
    (state: RootState) => state.reducer.getUserDetails,
  );
  const hasUnlimitedAccess =userData?.role_permissions?.GAME_MAKER_UNLIMITED_ACCESS;

  return (
    <ScrollView 
      style={globalStyles.flex1}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.notPlaying}>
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
          {!hasUnlimitedAccess ? <AdView imageStyle={globalStyles.homeBannerAd} zoneId={HomeAdZoneId} /> :  null }
        </View>
      </View>
    </ScrollView>
  );
};

export default NotAvailableView;
