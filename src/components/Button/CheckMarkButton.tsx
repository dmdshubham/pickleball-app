import React, { useState } from 'react';
import { View, TouchableOpacity, StyleSheet, Pressable } from 'react-native';
import { faQuestion, faCheck } from '@fortawesome/pro-regular-svg-icons';
import Icon from '../Icon';
import { Alignment, BorderRadius, BorderWidth, Color, Dimension, 
  FlexDirection, FontSizes, FontWeight, Fonts, IconSize, Percentages, Spacing } from '../../constants/common';
import Text from '../Text';

interface CheckMarkButtonProps {
  buttonName: string;
  dialogContent?: string;
  onQuestionPress?: (dialogContent: string) => void;
  onSelect?: (buttonName: string) => void;
}

const CheckMarkButton = ({ buttonName, dialogContent, onQuestionPress, onSelect }: CheckMarkButtonProps) => {
  const [selected, setSelected] = useState(false);

  const handlePress = () => {
    setSelected(!selected);
    //onSelect(buttonName); // TODO: should get handled while functionality integration
  };

  return (
    <Pressable
      style={[styles.button, selected && styles.buttonSelected]}
      onPress={handlePress}
    >
      <View style={styles.textWithIcon}>
        <Text
          content={buttonName}
          fontFamily={Fonts.workSans}
          fontSize={FontSizes.fontLarge2}
          fontWeight={FontWeight.medium}
        />
        <TouchableOpacity
          style={[styles.queIconContainer, selected && styles.queIconContainerSelected]}
          // onPress={() => onQuestionPress(dialogContent)} TODO: need to implement while functionality integration
        >
          <Icon iconName={faQuestion} size={IconSize.medium4} color={Color.black} />
        </TouchableOpacity>
      </View>
      <View style={[styles.checkContainer, selected && styles.checkContainerSelected]}>
        {selected && <Icon iconName={faCheck} size={IconSize.medium4} color={Color.arcticLime} />}
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    justifyContent: Alignment.space_between,
    backgroundColor: Color.black,
    borderWidth: BorderWidth.small1,
    borderColor: Color.white,
    borderRadius: BorderRadius.large4,
    width: Percentages.hundred,
    height: Dimension.medium2,
    paddingHorizontal: Spacing.medium4
  },
  buttonSelected: {
    backgroundColor: Color.iris,
    borderColor: Color.iris,
  },
  textWithIcon: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    justifyContent: Alignment.center,
  },
  label: {
    marginRight: Spacing.small3,
    lineHeight: Dimension.xSmall3
  },
  queIconContainer: {
    backgroundColor: Color.arcticLime,
    width: Dimension.xSmall1,
    height: Dimension.xSmall1,
    borderRadius: BorderRadius.medium4,
    alignItems: Alignment.center,
    justifyContent: Alignment.center,
    marginLeft: Spacing.small4,
  },
  queIconContainerSelected: {
    backgroundColor: Color.white,
  },
  checkContainer: {
    width: Dimension.xSmall1,
    height: Dimension.xSmall1,
    borderRadius: BorderRadius.medium2,
    borderWidth: BorderWidth.small1,
    borderColor: Color.white,
    alignItems: Alignment.center,
    justifyContent: Alignment.center,
  },
  checkContainerSelected: {
    backgroundColor: Color.black,
    borderWidth: BorderWidth.extraSmall,
  }
});

export default CheckMarkButton;
