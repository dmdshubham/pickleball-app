import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { ANIMATION_TYPE } from '@constants/enum';
import {
  gameDayPopupStyles,
  createSubPlayerModalStyles,
} from '@screens/BracketBuilder/styles';
import { CrossIcon } from '@assets/images';
import Text from '@components/Text';
import {
  Color,
  CountInt,
  Fonts,
  FontSizes,
  IconSize,
  Opacity,
  Spacing,
} from '@constants/common';
import { rf, rw } from '@utils/commonUtils';
import ModalView from '@components/ModalView';
import PlayerStatusBadge from '../PlayerStatusBadge';
import {
  MatchPlayerTypeProps,
  SubPlayerModalProps,
} from '@screens/BracketBuilder/types';
import { FlatList } from 'react-native-gesture-handler';
import { get } from 'lodash';
import { useTheme } from '@styles/theme/ThemeProvider';

interface RenderItemProps {
  item: MatchPlayerTypeProps;
  index: number;
}

const SubPlayerModal = ({
  isVisible,
  onRequestClose,
  data,
  selectedPlayer,
  onPressItem,
}: SubPlayerModalProps) => {
  const { theme } = useTheme();
  const subPlayerModalStyles = createSubPlayerModalStyles(theme);
  const renderGameDayItem = ({ item, index }: RenderItemProps) => {
    const isSelected = item?.uuid === selectedPlayer?.uuid;
    let user_name = item?.name.split(' ');
    let lastName = get(user_name, [CountInt.count2], '');

    return (
      <PlayerStatusBadge
        key={index}
        disabledTextButton
        buttonTitle={'Labels.brackets.sub'}
        onPressPlayer={() => onPressItem(item)}
        profileUrl={item?.profile}
        title={user_name[CountInt.count0]}
        subTitle={user_name[CountInt.count1] + '' + lastName}
        backgroundColor={isSelected ? Color.iris : Color.transparent}
        style={[
          subPlayerModalStyles.subPlayerStyle,
          isSelected && subPlayerModalStyles.selectedPlayerStyle,
        ]}
        isTouchable
        isSelected={isSelected}
      />
    );
  };

  const ItemSeparatorComponent = () => (
    <View style={gameDayPopupStyles.itemSeparator} />
  );

  return (
    <ModalView
      showBlurBackground
      animationType={ANIMATION_TYPE.SLIDE}
      style={subPlayerModalStyles.container}
      containerStyle={gameDayPopupStyles.modalParentContainer}
      onRequestClose={onRequestClose}
      visible={isVisible}>
      <View style={subPlayerModalStyles.subPlayerModalHeader}>
        <Text
          fontSize={FontSizes.fontMedium3}
          fontFamily={Fonts.workSansSemiBold}
          lineHeight={Spacing.large3}
          content="Labels.brackets.subPlayer"
        />
        <TouchableOpacity
          style={subPlayerModalStyles.popupHeaderCrossIcon}
          activeOpacity={Opacity.opacity7}
          onPress={onRequestClose}>
          <CrossIcon
            width={rw(IconSize.large3)}
            height={rw(IconSize.large3)}
            color={theme.colors.iconColor}
          />
        </TouchableOpacity>
      </View>
      <View style={subPlayerModalStyles.childContainer}>
        <FlatList
          data={data?.playersList}
          scrollEnabled={false}
          keyExtractor={(_, index) => index?.toString()}
          renderItem={renderGameDayItem}
          ItemSeparatorComponent={() => <ItemSeparatorComponent />}
        />
      </View>
    </ModalView>
  );
};

export default SubPlayerModal;
