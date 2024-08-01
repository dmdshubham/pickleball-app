import React, { useState } from 'react';
import Text from '@components/Text';
import {
  Fonts,
  FontSizes,
  ButtonRole,
  Percentages,
  Color,
} from '@constants/common';
import { View } from 'react-native';
import { Buttons, Labels } from '@constants/labels';
import TabHeader from '@components/TabHeader';
import { styles } from './styles';
import Button from '@components/Button';
import { NavigationProp, useNavigation } from '@react-navigation/native';

const SetStatus = () => {
  const [tabName, setTab] = useState(Labels.setStatus.notAvailable);
  const navigation = useNavigation<NavigationProp>();

  const tabItemPress = (itemName: string) => {
    setTab(itemName);
  };

  const notAvailableView = () => {
    return (
      <Text
        content={Labels.setStatus.youNotLooking}
        fontFamily={Fonts.workSansRegular}
        fontSize={FontSizes.fontMedium1}
        style={styles.youNotLooking}
      />
    );
  };

  const bottomButtonsView = () => {
    return (
      <View style={styles.buttonsView}>
        <Button
          width={Percentages.percent45}
          title={Buttons.CANCEL}
          role={ButtonRole.transparentContainerYellow}
          color={Color.white}
          onPress={() => navigation.goBack()}
        />
        <Button
          width={Percentages.percent45}
          color={Color.chineseBlack}
          title={Buttons.SAVE}
          role={ButtonRole.primary}
          onPress={() => {}}
        />
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Text
        content={Labels.setStatus.setYourStatus}
        fontFamily={Fonts.workSansMedium}
        fontSize={FontSizes.fontLarge4}
        style={styles.setLoc}
      />
      <TabHeader
        selectedTitle={tabName}
        tabSelectedItem={tabItemPress}
        screenName={Labels.setStatus.setStatus}
        tabHeaders={[
          Labels.setStatus.notAvailable,
          Labels.setStatus.available,
          Labels.setStatus.playing,
        ]}></TabHeader>

      {tabName === Labels.setStatus.notAvailable ? notAvailableView() : null}
      {bottomButtonsView()}
    </View>
  );
};

export default SetStatus;
