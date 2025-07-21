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
  Percentages,
} from '../../../../constants/common';
import * as screens from '../../../../constants/screens';
import globalStyles from '../../../../styles/globalStyles';
import { createStyles } from './styles';

const InviteSuccess = ({ route }) => {
  const handleViewGame = () => {
    navigate(screens.GAME_DETAILS, {
      gameId: route?.params?.gameId,
      isOrganizer: true,
      gameDayId: route?.params?.gameDayId,
      categoryId: route?.params?.categoryId,
    });
  };

  const { theme } = useTheme();
  const styles = createStyles(theme);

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
          fontFamily={Fonts.workSansMedium}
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
          />
        </View>
      </View>
    </CommonSafeAreaView>
  );
};

export default InviteSuccess;
