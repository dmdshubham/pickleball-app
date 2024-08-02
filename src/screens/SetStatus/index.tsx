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
import SetStatusAvailable from './SetStatusAvailable';

const SetStatus = () => {
  const [tabName, setTab] = useState(Labels.setStatus.Not_Available);
  const navigation = useNavigation<NavigationProp>();

  const tabItemPress = (itemName: string) => {
    setTab(itemName);
  };

  const notAvailableView = () => {
    return (
      <Text
        content={Labels.setStatus.You_Not_Looking}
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
        content={Labels.setStatus.Set_Your_Status}
        fontFamily={Fonts.workSansMedium}
        fontSize={FontSizes.fontLarge4}
        style={styles.setLoc}
      />
      <TabHeader
        selectedTitle={tabName}
        tabSelectedItem={tabItemPress}
        screenName={Labels.setStatus.Set_Status}
        tabHeaders={[
          Labels.setStatus.Not_Available,
          Labels.setStatus.available,
          Labels.setStatus.playing,
        ]}
      />

      {tabName === Labels.setStatus.Not_Available ? (
        notAvailableView()
      ) : (
        <SetStatusAvailable />
      )}
      {bottomButtonsView()}
    </View>
  );
};

export default SetStatus;
