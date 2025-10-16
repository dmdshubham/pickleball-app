import Button from '@components/Button';
import Text from '@components/Text';
import {
  ButtonRole,
  Color,
  CountInt,
  FlexDirection,
  Fonts,
  FontSizes,
  Opacity,
  Percentages,
  Radius,
  Spacing,
} from '@constants/common';
import { ANIMATION_TYPE } from '@constants/enum';
import { BlurTypeEnum } from '@enums/ENUM';
import { BlurView } from '@react-native-community/blur';
import { useTheme } from '@styles/theme/ThemeProvider';
import React from 'react';
import {
  FlatList,
  Modal,
  StyleSheet,
  TouchableWithoutFeedback,
  View,
  ViewProps,
} from 'react-native';
import { createStyles } from './styles';
import ToggleSwitch from '@components/ToggleSwitch';
import { RemovePlayerInfoProps } from '../../../../types/common';
import globalStyles from '@styles/globalStyles';

interface RemovePlayerModalProps {
  isVisible: boolean;
  onRequestClose: () => void;
  disableOutsideClick?: boolean;
  showBlurBackground?: boolean;
  blurBackgroundColor?: string;
  data: RemovePlayerInfoProps[];
  buttonContainerStyle?: ViewProps['style'];
  onPressCancelButton: () => void;
  onPressSaveButton: () => void;
  modalContainerStyle?: ViewProps['style'];
  onPressToggle: (val: RemovePlayerInfoProps) => void;
}

const RemovePlayerModal = ({
  isVisible,
  onRequestClose,
  disableOutsideClick,
  showBlurBackground,
  blurBackgroundColor = Color.blurBackground,
  data,
  buttonContainerStyle,
  onPressCancelButton,
  onPressSaveButton,
  modalContainerStyle,
  onPressToggle,
}: RemovePlayerModalProps) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  return (
    <Modal
      transparent
      visible={isVisible}
      animationType={ANIMATION_TYPE.FADE}
      onRequestClose={onRequestClose}>
      <View style={styles.overlay}>
        {showBlurBackground ? (
          <BlurView
            style={[
              styles.blurViewStyle,
              {
                backgroundColor: blurBackgroundColor,
              },
            ]}
            blurType={BlurTypeEnum.LIGHT}
            blurAmount={Radius.radius15}
            reducedTransparencyFallbackColor={Color.white}
          />
        ) : null}
        <TouchableWithoutFeedback
          accessible={false}
          touchSoundDisabled
          onPress={() => {
            if (!disableOutsideClick) {
              onRequestClose();
            }
          }}>
          <View style={StyleSheet.absoluteFill} />
        </TouchableWithoutFeedback>
        <View style={[styles.modalContentContainerStyle, modalContainerStyle]}>
          <Text
            content={'Alert.removePlayer'}
            fontSize={FontSizes.fontMedium3}
            fontFamily={Fonts.workSansSemiBold}
            lineHeight={Spacing.large3}
            style={styles.titleTextStyle}
          />
          <FlatList
            data={data}
            showsVerticalScrollIndicator={false}
            extraData={data}
            style={globalStyles.flex1}
            keyExtractor={(_, idx) => idx?.toString()}
            renderItem={({ item: playerItem, index }) => (
              <View style={styles.removePlayerRowContainer}>
                <View style={styles.PlayerNameWrapperStyle}>
                  <Text
                    content={
                      playerItem.player_one_first_name +
                      ' ' +
                      playerItem.player_one_last_name
                    }
                    fontSize={FontSizes.fontMedium1}
                    fontFamily={Fonts.workSansMedium}
                    lineHeight={Spacing.large3}
                    style={styles.playerNameTextStyle}
                    numberOfLines={CountInt.count2}
                  />
                  {playerItem.player_two_uuid?.length > CountInt.count0 && (
                    <Text
                      content={
                        playerItem.player_two_first_name +
                        ' ' +
                        playerItem.player_two_last_name
                      }
                      fontSize={FontSizes.fontMedium1}
                      fontFamily={Fonts.workSansMedium}
                      lineHeight={Spacing.large3}
                      style={styles.playerNameTextStyle}
                      numberOfLines={CountInt.count2}
                    />
                  )}
                </View>

                <ToggleSwitch
                  onChangeToggle={() => {
                    onPressToggle(playerItem);
                  }}
                  isToggled={playerItem.is_opt_out}
                />
              </View>
            )}
          />
          <View style={[styles.buttonRowWrapper, buttonContainerStyle]}>
            <Button
              activeOpacity={Opacity.opacity7}
              onPress={onPressCancelButton}
              width={Percentages.percent45}
              title={'Buttons.CANCEL'}
              role={ButtonRole.transparentContainerYellow}
              color={theme.colors.textActive}
            />
            <Button
              activeOpacity={Opacity.opacity7}
              onPress={onPressSaveButton}
              width={Percentages.percent45}
              color={Color.chineseBlack}
              title={'Buttons.SAVE'}
              role={ButtonRole.primary}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default RemovePlayerModal;
