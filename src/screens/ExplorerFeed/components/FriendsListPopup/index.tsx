import React, { useState } from 'react';
import { View, FlatList } from 'react-native';
import { styles } from './styles';
import ModalView from '@components/ModalView';
import globalStyles from '@styles/globalStyles';
import { friendsListPopupProps } from './types';
import GameCard from '@components/GameCard';
import { GameCardProps } from '@components/GameCard/types';
import { ProfileImages, SinglesNewsDummyList } from '../../../../data/DummyDataList';
import LocationCard from '@screens/HomeFeed/GamesNearYou/ListItem/ListItem';
import ProfileCircleHeader from '@components/ProfileCircleHeader';
import { Labels } from '@constants/labels';
import Text from '@components/Text';

const FriendListPopup = ({ handleClose }: friendsListPopupProps) => {
  const [listData, setListData] = useState(SinglesNewsDummyList);

  return (
    <ModalView>
      <View style={globalStyles.centeredView}>
        <View style={styles.modalView}>
          <ProfileCircleHeader
            ProfileImages={ProfileImages}
            title={Labels.exploreScreen.People}
            subTitle={Labels.exploreScreen.WantToPlay}
            isPopupHeader={true}
            onClosePress={handleClose}
          />
          <Text content='List will be here' />
        </View>
      </View>
    </ModalView>
  );
};
export default FriendListPopup;
