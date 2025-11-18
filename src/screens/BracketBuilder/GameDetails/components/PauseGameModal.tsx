import Button from '@components/Button';
import Text from '@components/Text';
import { TouchableOpacity, View } from 'react-native';
import {
  ButtonRole,
  Color,
  CountInt,
  Fonts,
  FontSizes,
  IconSize,
  Opacity,
  Percentages,
  Spacing,
} from '@constants/common';
import { createStyles } from './styles';
import { useTheme } from '@styles/theme/ThemeProvider';
import CustomBottomSheet from '@components/CustomBottomSheet';
import { CrossIcon } from '@assets/images';
import ToggleSwitch from '@components/ToggleSwitch';
import { useEffect, useState } from 'react';

interface PauseGameModalComponentProps {
  onPressSave: (val: boolean) => void;
  isVisible: boolean;
  onClose: () => void;
  isGamePaused: boolean;
}

const PauseGameModalComponent = ({
  onPressSave,
  isVisible,
  onClose,
  isGamePaused,
}: PauseGameModalComponentProps) => {
  const { theme } = useTheme();
  const pauseGameModalStyle = createStyles(theme);
  const [isToggled, setIsToggled] = useState<boolean>(false);

  useEffect(() => {
    setIsToggled(isGamePaused);
  }, [isGamePaused]);

  return (
    <CustomBottomSheet
      showBlurBackground
      containerStyle={pauseGameModalStyle.sheetContainerStyle}
      onClose={onClose}
      visible={isVisible}>
      <View style={pauseGameModalStyle.modalHeaderContainer}>
        <Text
          fontFamily={Fonts.workSansSemiBold}
          fontSize={FontSizes.fontMedium1}
          lineHeight={Spacing.large3}
          content={'Labels.myAccount.pauseGame'}
        />
        <TouchableOpacity
          hitSlop={{
            top: CountInt.count10,
            bottom: CountInt.count10,
            left: CountInt.count10,
            right: CountInt.count10,
          }}
          onPress={onClose}
          activeOpacity={Opacity.opacity7}>
          <CrossIcon
            height={IconSize.large3}
            width={IconSize.large3}
            strokeWidth={CountInt.count2}
            color={Color.black}
          />
        </TouchableOpacity>
      </View>
      <View style={pauseGameModalStyle.pauseModalContainer}>
        <View style={pauseGameModalStyle.topFlexContainer}>
          <View style={pauseGameModalStyle.toggleViewContainer}>
            <Text
              lineHeight={Spacing.large3}
              fontFamily={Fonts.workSansMedium}
              fontSize={FontSizes.fontMedium1}
              content={'Labels.myAccount.pauseGame'}
            />
            <ToggleSwitch onChangeToggle={setIsToggled} isToggled={isToggled} />
          </View>
          <Text
            lineHeight={Spacing.large3}
            fontFamily={Fonts.interRegular}
            fontSize={FontSizes.fontMedium1}
            content="Labels.brackets.pauseGameModalDescription"
          />
        </View>
        <View style={pauseGameModalStyle.buttonRowWrapper}>
          <Button
            titleStyle={pauseGameModalStyle.buttonTextStyle}
            width={Percentages.percent48}
            title="Buttons.CANCEL"
            role={ButtonRole.transparentContainerYellow}
            onPress={onClose}
            activeOpacity={Opacity.opacity8}
          />
          <Button
            width={Percentages.percent48}
            titleStyle={pauseGameModalStyle.buttonTextStyle}
            color={Color.white}
            title="Buttons.SAVE"
            role={ButtonRole.primary}
            onPress={() => onPressSave(isToggled)}
            activeOpacity={Opacity.opacity8}
          />
        </View>
      </View>
    </CustomBottomSheet>
  );
};
export default PauseGameModalComponent;
