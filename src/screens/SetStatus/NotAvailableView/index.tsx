import NotPlaying from '@assets/images/notPlaying';
import AdView from '@components/AdView';
import {
  ButtonRole,
  Color,
  Fonts,
  FontSizes,
  HomeAdZoneId,
  Percentages,
} from '@constants/common';
import globalStyles from '@styles/globalStyles';
import React from 'react';
import { ScrollView, View } from 'react-native';
import { styles } from './styles';
import { NotAvailableViewProps } from './types';
import Text from '@components/Text';
import { useTheme } from '@styles/theme/ThemeProvider';
import { RootState } from '@redux/store';
import { useSelector } from 'react-redux';
import { UserPlayingStatus } from '@enums/ENUM';
import { t } from 'i18next';
import Button from '@components/Button';

const NotAvailableView = ({ status, handleSave }: NotAvailableViewProps) => {
  const { theme } = useTheme();
  const { userData } = useSelector(
    (state: RootState) => state.reducer.getUserDetails,
  );
  const hasUnlimitedAccess =
    userData?.role_permissions?.GAME_MAKER_UNLIMITED_ACCESS;
  const getStatus = () => {
    console.log(typeof status);
    console.log(typeof UserPlayingStatus.WANT_TO_PLAY);

    let currentStatus = '';
    switch (status) {
      case UserPlayingStatus.WANT_TO_PLAY:
        currentStatus = t('Labels.setStatus.RestingMessage').replace(
          '{{status}}',
          t('Labels.setStatus.LookingToPlay'),
        );
        break;
      case UserPlayingStatus.ON_THE_COURT:
        currentStatus = t('Labels.setStatus.RestingMessage').replace(
          '{{status}}',
          t('Labels.setStatus.OnTheCourts'),
        );
        break;
      default:
        currentStatus = t('Labels.setStatus.RestingMessage').replace(
          '{{status}}',
          t('Labels.setStatus.Resting'),
        );
        currentStatus = currentStatus.split(' Click')[0];
    }
    return currentStatus;
  };

  return (
    <ScrollView style={globalStyles.flex1} showsVerticalScrollIndicator={false}>
      <View style={styles.notPlaying}>
        <Text
          content={getStatus()}
          fontFamily={Fonts.interRegular}
          fontSize={FontSizes.fontMedium1}
          style={[
            styles.youNotLooking,
            !theme.dark ? { color: Color.greyDim } : null,
          ]}
        />
        {status !== UserPlayingStatus.RESTING ? (
          <Button
            width={Percentages.percent45}
            color={theme.colors.textActive}
            title={'Buttons.Rest_Now'}
            role={ButtonRole.primary}
            style={globalStyles.marginTop16}
            onPress={() => handleSave()}
          />
        ) : null}
        <View style={styles.addBanner}>
          {!hasUnlimitedAccess ? (
            <AdView
              imageStyle={globalStyles.homeBannerAd}
              zoneId={HomeAdZoneId}
            />
          ) : null}
        </View>
      </View>
    </ScrollView>
  );
};

export default NotAvailableView;
