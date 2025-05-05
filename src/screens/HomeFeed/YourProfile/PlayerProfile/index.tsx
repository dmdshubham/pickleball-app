import DropdownList from '@components/DropdownList';
import Text from '@components/Text';
import { Color, Durations, MapRadius, ToastEnumType } from '@constants/common';
import globalStyles from '@styles/globalStyles';
import { Pressable, View } from 'react-native';
import { styles } from '../styles';
import CustomMap from '@components/CustomMap';
import { PlayerProfileProps } from '../types';
import { useEffect, useRef, useState } from 'react';
import { LimeGreenCrossIcon, Search } from '@assets/images';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';
import Config from 'react-native-config';
import { useHandleLocationSelect } from '@hooks/useHandleLocationSelect';
import { useTranslation } from 'react-i18next';
import useCreateNewGroup from '@redux/hooks/useCreateNewGroup';
import { fetchGameDictionaryInfo } from '@redux/reducers/createGroupSlice';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '@redux/store';
import { ApiKeys, Labels } from '@constants/labels';
import Slider from '@components/Slider';
import { SliderValues, ClearButtonMode } from '@enums/ENUM';
import { getGeocodeFromLatLng } from '@utils/commonUtils';
import { ShowGlobalToast } from '@utils/toastProvider';

const PlayerProfile = ({
  location,
  onChangeProfileData,
  playerProfileData,
  preSelectedLocation,
}: PlayerProfileProps) => {
  const googlePlacesRef = useRef(null);
  const { t } = useTranslation();
  const { gameDictionary } = useCreateNewGroup();
  const [inputText, setInputText] = useState('');
  const [playerType, setPlayerType] = useState('');
  const [gameFormat, setGameFormat] = useState('');
  const { selectedLocation, handleLocationSelect } = useHandleLocationSelect();
  const dispatch = useDispatch<AppDispatch>();
  const [sliderValue, setSliderValue] = useState(SliderValues.MIN);

  const handleClear = () => {
    setInputText('');
    googlePlacesRef.current?.setAddressText('');
  };

  useEffect(() => {
    dispatch(fetchGameDictionaryInfo());
    if (playerProfileData.players_type) {
      const selectedPlayerType = gameDictionary?.players_types.find(
        playerType => playerType.id === playerProfileData.players_type,
      );
      setPlayerType(selectedPlayerType?.player_type ?? '');
    } else {
      setPlayerType(gameDictionary?.players_types[0]?.player_type);
    }
    if (playerProfileData.game_format) {
      const selectedGamFormat = gameDictionary?.game_formats.find(
        gameFormat => gameFormat.id === playerProfileData.game_format,
      );
      setGameFormat(selectedGamFormat?.game_format ?? '');
    } else {
      setGameFormat(gameDictionary?.game_formats[0].game_format);
    }
    if (playerProfileData.willing_to_travel_miles) {
      setSliderValue(playerProfileData.willing_to_travel_miles);
    }
    if (preSelectedLocation?.latitude) {
      const currentLocation = {
        geometry: {
          location: {
            lat: preSelectedLocation.latitude,
            lng: preSelectedLocation.longitude,
          },
        },
      };
      handleLocationSelect(currentLocation);
    }
  }, []);

  useEffect(() => {
    onChangeProfileData(ApiKeys.WILLING_TO_TRAVEL, Math.round(sliderValue));
  }, [sliderValue]);

  const changePlayerType = (selectedItem: object) => {
    setPlayerType(selectedItem?.player_type ?? '');
    onChangeProfileData(ApiKeys.PLAYERS_TYPE, selectedItem.id);
  };

  const changeGameFormat = (selectedItem: object) => {
    setGameFormat(selectedItem?.game_format ?? '');
    onChangeProfileData(ApiKeys.GAME_FORMAT, selectedItem.id);
  };

  const onUpdateLocation = async LocDetails => {
    onChangeProfileData(
      ApiKeys.LONGITUDE,
      LocDetails?.geometry?.location?.lng || 0,
    );
    onChangeProfileData(
      ApiKeys.LATITUDE,
      LocDetails?.geometry?.location?.lat || 0,
    );
    if (LocDetails?.geometry?.location?.lng) {
      const addr = await getGeocodeFromLatLng(
        LocDetails?.geometry?.location?.lat,
        LocDetails?.geometry?.location?.lng,
      );
      onChangeProfileData(ApiKeys.CITY, addr?.city ?? '');
      onChangeProfileData(ApiKeys.STATE, addr?.state ?? '');
      onChangeProfileData(ApiKeys.COUNTRY, addr?.country ?? '');
    }
  };

  return (
    <View style={styles.paddingBottom150}>
      <Text
        content={'Labels.myAccount.homeAddress'}
        style={[globalStyles.header2, globalStyles.marginTop16]}
      />
      <View style={styles.suggestionsContainer}>
        <GooglePlacesAutocomplete
          ref={googlePlacesRef}
          placeholder={t('Placeholders.SEARCH')}
          onPress={(data, details = null) => {
            handleLocationSelect(details);
            onUpdateLocation(details);
          }}
          onFail={error => {
            ShowGlobalToast(
              error,
              ToastEnumType.error,
              Durations.High,
              ToastEnumType.modal,
            );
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
            clearButtonMode: ClearButtonMode.never,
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
            radius={sliderValue}
            location={location}
            marker={selectedLocation}
            showBottomSheet={false}
            isCourtIconAsMarker={false}
          />
        )}
      </View>
      <View style={styles.bottomTexts}>
        <Text
          content={'Labels.myAccount.distanceWilling'}
          style={globalStyles.header2}
        />
        <Text
          content={`${Math.round(sliderValue)} ${Labels.onboarding.Miles}`}
          style={globalStyles.header2}
        />
      </View>
      <Slider
        min={SliderValues.MIN}
        max={SliderValues.MAX}
        sliderValue={sliderValue}
        onValueChange={setSliderValue}
        initialValue={SliderValues.MIN}
      />

      <Text
        content={'Labels.myAccount.playerType'}
        style={[globalStyles.header2, globalStyles.marginTop16]}
      />
      <DropdownList
        dataList={gameDictionary.players_types ?? []}
        firstItem={playerType}
        fromEditProfile={true}
        objectKey={ApiKeys.PLAYER_TYPE}
        onSelect={changePlayerType}
      />
      <Text
        content={'Labels.myAccount.playPreference'}
        style={[globalStyles.header2, globalStyles.marginTop16]}
      />
      <DropdownList
        dataList={gameDictionary.game_formats ?? []}
        firstItem={gameFormat}
        fromEditProfile={true}
        objectKey={ApiKeys.GAME_FORMAT}
        onSelect={changeGameFormat}
      />
    </View>
  );
};

export default PlayerProfile;
