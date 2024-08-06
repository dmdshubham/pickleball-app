import React, { useState } from 'react';
import { View, FlatList } from 'react-native';
import { styles } from './styles';
import Text from '@components/Text';
import { FontSizes, Fonts } from '@constants/common';
import ModalView from '@components/ModalView';
import { AvailableTimeSetStatusList } from '../../../data/DummyDataList';
import ListItem from './ListItem';
import { Labels } from '@constants/labels';
import { closeButtonProps, ListItemProps } from './Types/types';
import OnboardingFooter from '@components/Footer/Onboarding';
import { Buttons } from '@constants/labels';

const AvailableTimes = ({ handleClose }: closeButtonProps) => {
  const [listData, setListData] = useState(AvailableTimeSetStatusList);

  return (
    <ModalView>
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          <View style={styles.textView}>
            <Text
              content={'Available Times'}
              fontFamily={Fonts.workSansSemiBold}
              fontSize={FontSizes.fontLarge4}
            />
            <FlatList
              data={listData}
              extraData={listData}
              keyExtractor={(item, index) => index.toString()}
              contentContainerStyle={styles.flatlistStyle}
              style={styles.listMainStyle}
              renderItem={({ item }: ListItemProps) => <ListItem item={item} />} />
          </View>
          <OnboardingFooter
            backTitle={Buttons.BACK}
            nextTitle={Buttons.EDIT}
            onBackPress={handleClose}
            onNextPress={() => { }}
          />
        </View>
      </View>
    </ModalView>
  );
};
export default AvailableTimes;
