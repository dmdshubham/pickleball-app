import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { ANIMATION_TYPE } from '@constants/enum';
import {
  bracketBuilderStyles,
  gameDayPopupStyles,
  subPlayerModalStyles,
} from '@screens/BracketBuilder/styles';
import { CrossIcon } from '@assets/images';
import Text from '@components/Text';
import { Color, FontSizes, IconSize, Opacity } from '@constants/common';
import { rf, rw } from '@utils/commonUtils';
import ModalView from '@components/ModalView';
import PlayerStatusBadge from '../PlayerStatusBadge';
import {
  SubPlayerItemProps,
  SubPlayerModalProps,
} from '@screens/BracketBuilder/types';
import { FlatList } from 'react-native-gesture-handler';

const SubPlayerModal = ({
  isVisible,
  onRequestClose,
  data,
  selectedPlayer,
  onPressItem,
}: SubPlayerModalProps) => {
  const renderGameDayItem = ({ item, index }: SubPlayerItemProps) => {
    const isSelected = item?.uuid === selectedPlayer?.uuid;
    return (
      <PlayerStatusBadge
        key={index}
        disabledTextButton
        buttonTitle={'Labels.brackets.sub'}
        onPressPlayer={() => onPressItem(item)}
        profileUrl={item?.profile_image}
        title={item?.first_name}
        subTitle={item?.last_name}
        backgroundColor={isSelected ? Color.iris : Color.transparent}
        style={[
          subPlayerModalStyles.subPlayerStyle,
          isSelected && subPlayerModalStyles.selectedPlayerStyle,
        ]}
        isTouchable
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
          color={Color.white}
          fontSize={rf(FontSizes.fontLarge2)}
          content="Labels.brackets.subPlayer"
        />
        <TouchableOpacity
          style={bracketBuilderStyles.popupHeaderCrossIcon}
          activeOpacity={Opacity.opacity7}
          onPress={onRequestClose}>
          <CrossIcon
            width={rw(IconSize.large3)}
            height={rw(IconSize.large3)}
            color={Color.arcticLime}
          />
        </TouchableOpacity>
      </View>
      <View style={subPlayerModalStyles.childContainer}>
        <FlatList
          data={data}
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
