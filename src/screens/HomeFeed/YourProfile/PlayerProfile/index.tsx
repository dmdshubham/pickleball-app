import DropdownList from '@components/DropdownList';
import Text from '@components/Text';
import {
  Color,
  distanse,
  MapRadius,
  PlayerType,
  PlayPreference,
  SkillLevel,
} from '@constants/common';
import globalStyles from '@styles/globalStyles';
import { Alert, Pressable, View } from 'react-native';
import { styles } from '../styles';
import CustomMap from '@components/CustomMap';
import { PersonalDetailsProps } from '../types';
import { useRef, useState } from 'react';
import { LimeGreenCrossIcon, Search } from '@assets/images';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';
import Config from 'react-native-config';
import { useHandleLocationSelect } from '@hooks/useHandleLocationSelect';
import { useTranslation } from 'react-i18next';

const PlayerProfile = ({
  handleSearch,
  location,
}: PersonalDetailsProps) => {
  const customMapViewRef = useRef(null);
  const googlePlacesRef = useRef(null);
  const { t } = useTranslation();

  const [inputText, setInputText] = useState('');
  const { selectedLocation, handleLocationSelect } = useHandleLocationSelect();

  const handleClear = () => {
    setInputText('');
    googlePlacesRef.current?.setAddressText('');
  };
  
  return (
    <View style={styles.paddingBottom150}>
      <Text
        content={'Labels.myAccount.homeAddress'}
        style={[
          globalStyles.header2,
          globalStyles.marginTop16,
        ]}
      />
      <View style={styles.suggestionsContainer}>
        <GooglePlacesAutocomplete
          ref={googlePlacesRef}
          placeholder={t('Placeholders.SEARCH')}
          onPress={(data, details = null) => {
            handleLocationSelect(details);
          }}
          onFail={error => {
            Alert.alert(`Error: ${error}`);
          }}
          query={{
            key: `${Config.GOOOGLE_KEY}`,
            language: 'en',
          }}
          fetchDetails={true}
          disableScroll={true}
          textInputProps={{
            placeholderTextColor: Color.dimGray,
            value: inputText,
            onChangeText: text => {
              setInputText(text);
            },
          }}
          renderRightButton={() =>
            inputText ? (
              <Pressable onPress={handleClear}>
                <LimeGreenCrossIcon />
              </Pressable>
            ) : (
              <Search />
            )
          }
          styles={styles.autosuggestionContainer}
        />
      </View>
      
      <View style={styles.mapContainer}>
        {location && (
          <CustomMap
            ref={customMapViewRef}
            radius={MapRadius}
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
