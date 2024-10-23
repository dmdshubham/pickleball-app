import DropdownList from '@components/DropdownList';
import Text from '@components/Text';
import {
  distanse,
  PlayerType,
  PlayPreference,
  SkillLevel,
} from '@constants/common';
import { Labels, Placeholders } from '@constants/labels';
import globalStyles from '@styles/globalStyles';
import { View } from 'react-native';
import { styles } from '../styles';
import SearchBar from '@screens/ProfileFavCourts/SearchBar';
import CustomMap from '@components/CustomMap';
import { PersonalDetailsProps } from '../types';
import { useRef } from 'react';

const PlayerProfile = ({
  handleSearch,
  location,
  selectedLocation,
}: PersonalDetailsProps) => {
  const customMapViewRef = useRef(null);

  return (
    <View style={styles.paddingBottom150}>
      <Text
        content={'Labels.myAccount.homeAddress'}
        style={[
          globalStyles.header2,
          globalStyles.marginTop16,
          styles.marginBottom24,
        ]}
      />
      <SearchBar
        searchText={''}
        handleSearch={handleSearch}
        placeHolder={'Placeholders.SEARCH'}
        autoFocus={false}
      />
      <View style={styles.mapContainer}>
        {location && (
          <CustomMap
            ref={customMapViewRef}
            radius={10}
            location={location}
            marker={selectedLocation}
            showBottomSheet={true}
          />
        )}
      </View>
      <Text
        content={'Labels.myAccount.distanceWilling'}
        style={[globalStyles.header2, globalStyles.marginTop16]}
      />
      <DropdownList
        dataList={distanse}
        firstItem={distanse[0]}
        fromEditProfile={true}
      />
      <Text
        content={'Labels.myAccount.playerType'}
        style={[globalStyles.header2, globalStyles.marginTop16]}
      />
      <DropdownList
        dataList={PlayerType}
        firstItem={PlayerType[0]}
        fromEditProfile={true}
      />
      <Text
        content={'Labels.myAccount.playPreference'}
        style={[globalStyles.header2, globalStyles.marginTop16]}
      />
      <DropdownList
        dataList={PlayPreference}
        firstItem={PlayPreference[0]}
        fromEditProfile={true}
      />
      <Text
        content={'Labels.myAccount.skillLevel'}
        style={[globalStyles.header2, globalStyles.marginTop16]}
      />
      <DropdownList
        dataList={SkillLevel}
        firstItem={SkillLevel[0]}
        fromEditProfile={true}
      />
    </View>
  );
};

export default PlayerProfile;
