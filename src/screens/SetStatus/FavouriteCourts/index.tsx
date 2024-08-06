import React, { useState } from 'react';
import { View, FlatList, TouchableOpacity } from 'react-native';
import { styles } from './styles';
import { CloseYellow, PickleballYellow } from '@assets/images';
import Text from '@components/Text';
import { FontSizes, Fonts } from '@constants/common';
import ModalView from '@components/ModalView';
import globalStyles from '@styles/globalStyles';
import { GamesNearList } from '../../../data/DummyDataList';
import ListItem from './ListItem';
import { Labels } from '@constants/labels';
// import { closeButtonProps, ListItemProps } from './Types/types';
import OnboardingFooter from '@components/Footer/Onboarding';
import { Buttons } from '@constants/labels';

const FavouriteCourts = ({ handleClose }: closeButtonProps) => {
  const [listData, setListData] = useState(GamesNearList);

  return (
    <ModalView>
      <View style={globalStyles.centeredView}>
        <View style={styles.modalView}>
          <Text
            content={'Favourite Courts'}
            fontFamily={Fonts.workSansSemiBold}
            fontSize={FontSizes.fontLarge4}
            style={{ marginTop: 20, marginLeft: 20 }}
          />
          <FlatList
            data={listData}
            extraData={listData}
            keyExtractor={(item, index) => index.toString()}
            contentContainerStyle={styles.flatlistStyle}
            style={styles.listMainStyle}
            renderItem={({ item }: ListItemProps) => <ListItem item={item} />} />
            <View style={{marginTop:70}} />
          <OnboardingFooter
            backTitle={Buttons.BACK}
            nextTitle={'Edit'}
            onBackPress={() => { }}
            onNextPress={() => { }}
          />
        </View>


      </View>
    </ModalView>
  );
};
export default FavouriteCourts;
