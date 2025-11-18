import CommonSafeAreaView from '@components/CommonSafeareaView';
import { Buttons } from '@constants/labels';
import { useTheme } from '@styles/theme/ThemeProvider';
import { goBack, navigate } from '@utils/navUtils';
import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { ArrowLeft, ArrowRight } from '../../../../assets/images';
import Button from '../../../../components/Button';
import Text from '../../../../components/Text';
import {
  ButtonRole,
  Color,
  Fonts,
  FontSizes,
  FontWeight,
  NewsAdZoneId,
  Percentages,
} from '../../../../constants/common';
import {
  GAME_DETAILS,
  BRACKET_PICKUP_PICKLEBALL,
} from '@constants/screens';
import globalStyles from '../../../../styles/globalStyles';
import { createStyles } from './styles';
import AdView from '@components/AdView';
import { useSelector } from 'react-redux';
import { RootState } from '@redux/store';

const InviteSuccess = ({ route }) => {
  const handleViewGame = () => {
    navigate(BRACKET_PICKUP_PICKLEBALL, {
      screen: GAME_DETAILS,
      params: {
        gameId: route?.params?.gameId,
        isOrganizer: true,
        gameDayId: route?.params?.gameDayId,
        categoryId: route?.params?.categoryId,
      },
    });
  };

  const { userData } = useSelector(
    (state: RootState) => state.reducer.getUserDetails,
  );
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const hasUnlimitedAccess =userData?.role_permissions?.GAME_MAKER_UNLIMITED_ACCESS;

  return (
    <CommonSafeAreaView>
      <TouchableOpacity style={styles.subContainer} onPress={goBack}>
        <ArrowLeft
          color={theme.dark ? Color.white : Color.black}
          style={globalStyles.marginRight12}
        />
      </TouchableOpacity>

      <View style={styles.container}>
        <Text
          content={'Labels.gameInvite.NiceWork'}
          fontFamily={Fonts.workSansSemiBold}
          fontSize={FontSizes.fontLarge2}
          fontWeight={FontWeight.semiBold}
        />
        <Text
          content={'Labels.gameInvite.YourGameHasBeenCreated'}
          fontFamily={Fonts.interRegular}
          fontSize={FontSizes.fontMedium1}
        />
        <View style={styles.btnContainer}>
          <Button
            onPress={handleViewGame}
            width={Percentages.hundred}
            title={Buttons.GO_TO_YOUR_GAME}
            role={ButtonRole.primary}
            rightImageComponent={<ArrowRight />}
            titleStyle={styles.buttonTitle}
          />
        </View>
      </View>
      {/* <View style={styles.BottomAd}>
        {!hasUnlimitedAccess ? <AdView zoneId={NewsAdZoneId} imageStyle={globalStyles.newsStripAd} /> : null}
      </View> */}
    </CommonSafeAreaView>
  );
};

export default InviteSuccess;
