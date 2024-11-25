import React, { useState } from 'react';
import { View, FlatList } from 'react-native';
import { styles } from './styles';
import { Location_marker } from '@assets/images';
import Button from '@components/Button';
import { Color, ButtonRole } from '@constants/common';
import { NearbyDummyList } from '../../../data/DummyDataList';
import Text from '@components/Text';
import { Spacing, FontSizes, Fonts } from '@constants/common';
import { ItemProps, ListItemProps, PpaTournamentProps } from './Types/types';
import { isGuestUser } from '@utils/authRoles';
import { navigate } from '@utils/navUtils';
import { HOME_FEED, WEBVIEW } from '@constants/screens';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { amplitudeEvents } from '@analytics/amplitudeEvents';

const NearbyHorizontalList = ({ showSignupModal }: PpaTournamentProps) => {
  const [listData, setListData] = useState(NearbyDummyList);
  const isGuestLogin = isGuestUser();
  const userProps = useUserTrackingProps();

  const registerTournament = (webUrl: string) => {
    amplitudeTrackEvent(amplitudeEvents.REGISTER_NOW, userProps, {
      screenName: HOME_FEED,
    });
    isGuestLogin ? showSignupModal() : openWebView(webUrl);
  };

  const openWebView = (webUrl: string) => {
    // TODO: weburl needed from API.
    // navigate(WEBVIEW, {
    //   url: webUrl,
    //   title: Labels.homeFeed.Tournaments_near_you,
    // });
  };

  const renderListItems = (item: ItemProps) => {
    return (
      <View style={styles.listMainView}>
        <View style={styles.listImgView} />
        <View style={styles.listTextView}>
          <Text
            content={item.startDate + '-' + item.endDate}
            fontFamily={Fonts.sfProRegular}
            fontSize={FontSizes.fontSmall2}
          />
          <Text
            content={item.title}
            style={styles.title}
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontMedium3}
          />
          <View style={styles.locationView}>
            <Location_marker />
            <Text
              content={item.address}
              fontFamily={Fonts.sfProRegular}
              fontSize={FontSizes.fontSmall2}
              style={styles.address}
            />
          </View>
          <Button
            onPress={() => {
              registerTournament(item.address);
            }}
            color={Color.chineseBlack}
            height={Spacing.medium1}
            title={'Buttons.REGISTER_NOW'}
            role={ButtonRole.primarySmallHeight}
          />
        </View>
      </View>
    );
  };

  return (
    <View style={styles.listContainer}>
      <FlatList
        data={listData}
        extraData={listData}
        keyExtractor={(item, index) => index.toString()}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.flatlistStyle}
        renderItem={({ item }: ListItemProps) => renderListItems(item)}
      />
    </View>
  );
};
export default NearbyHorizontalList;
