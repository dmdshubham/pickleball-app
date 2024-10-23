import {
  View,
  ImageBackground,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { ArrowDown, ArrowUp, FavouriteUnselected } from '@assets/images';
import Text from '@components/Text';
import OnboardingFooter from '@components/Footer/Onboarding';
import { styles } from './styles';
import { Buttons, Labels } from '@constants/labels';
import { useState } from 'react';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { courtItems, CourtInfo } from '../../../../data/DummyDataList';
import {
  calculateDistance,
  getCourtAvailabilityMessage,
  openMap,
} from '@utils/commonUtils';
import { Color, Fonts, FontSizes, MapRadius } from '@constants/common';
import CustomMap from '@components/CustomMap';
import { LocationDeltas } from '@enums/ENUM';
import CourtAvailabilities from './CourtAvailibilities';
import CourtFeatures from './CourtFeatures';
import CourtContact from './CourtContact';
import HorizontalRule from '@components/HorizontalRule';
import CourtAmenities from './CourtAmenities';
import { useTranslation } from 'react-i18next';

const CourtsInfo = () => {
  const [location, setLocation] = useState({
    latitude: CourtInfo.latitude,
    longitude: CourtInfo.longitude,
    latitudeDelta: LocationDeltas.LATITUDE_DELTA,
    longitudeDelta: LocationDeltas.LONGITUDE_DELTA,
  });
  const { t } = useTranslation();
  const [isAvailibilityVisible, setIsAvailibilityVisible] =
    useState<boolean>(false);

  const navigation = useNavigation<NavigationProp>();

  const distance = calculateDistance(
    location?.latitude,
    location?.longitude,
    CourtInfo?.latitude,
    CourtInfo?.longitude,
  );

  return (
    <SafeAreaView style={styles.mainContainer}>
      <ScrollView style={styles.container}>
        <ImageBackground
          source={require('../../../../assets/images/bgSavedGames.png')}
          style={styles.image}>
          <TouchableOpacity style={styles.favoriteIcon}>
            <FavouriteUnselected />
          </TouchableOpacity>
        </ImageBackground>
        <View style={styles.courtContainer}>
          {CourtInfo?.courts_availabilities?.length > 0 ? (
            <Text
              content={`${getCourtAvailabilityMessage(CourtInfo)} • ${distance} ${t('Labels.gameScreen.kiloMeter')}`}
              links={[
                {
                  text: t('Labels.common.Open'),
                  onPress: () => {},
                  style: {
                    color: getCourtAvailabilityMessage(CourtInfo)
                      ? Color.arcticLime
                      : Color.white,
                  },
                },
              ]}
              color={Color.white}
              fontSize={FontSizes.fontMedium3}
              fontFamily={Fonts.workSansMedium}
            />
          ) : null}
          <View style={styles.titleContainer}>
            <Text style={styles.title} content={CourtInfo.court_name} />
          </View>
          <View style={styles.courtInfo}>
            <Text style={styles.courtsCount} content={CourtInfo.badges} />
          </View>
          <View style={styles.courtItemContainer}>
            {courtItems.map((item, index) => (
              <View key={index}>{<CourtFeatures item={item} />}</View>
            ))}
          </View>
          <HorizontalRule />
          <Text
            content={'Labels.exploreCourtScreen.About_This_Court'}
            style={styles.aboutCourt}
          />
          <Text
            content={'Labels.exploreCourtScreen.Business_Hrs'}
            style={styles.h3}
          />
          <View
            style={[
              styles.showAvilibilitiesContainer,
              styles.marginTop32,
              styles.marginBottom8,
            ]}>
            <Text
              content={`${getCourtAvailabilityMessage(CourtInfo)}`}
              links={[
                {
                  text: 'Labels.common.Open',
                  onPress: () => {},
                  style: {
                    color: getCourtAvailabilityMessage(CourtInfo)
                      ? Color.arcticLime
                      : Color.white,
                  },
                },
              ]}
              color={Color.white}
              fontSize={FontSizes.fontMedium3}
              fontFamily={Fonts.workSansMedium}
            />
            <TouchableOpacity
              style={styles.marginLeft8}
              onPress={() => setIsAvailibilityVisible(!isAvailibilityVisible)}>
              {isAvailibilityVisible ? <ArrowUp /> : <ArrowDown />}
            </TouchableOpacity>
          </View>
          {isAvailibilityVisible ? (
            <>
              {CourtInfo.courts_availabilities.map((item, index) => (
                <CourtAvailabilities key={index} item={item} />
              ))}
            </>
          ) : null}
          <Text
            content={'Labels.exploreCourtScreen.Amenities'}
            style={[styles.h3, styles.courtItemContainer]}
          />
          {CourtInfo?.amenities?.map((item, index) => (
            <CourtAmenities key={index} item={item} />
          ))}
          <Text
            content={'Labels.exploreCourtScreen.Contact'}
            style={styles.h3}
          />
          <CourtContact courtInfo={CourtInfo} />
          <HorizontalRule />
          <Text
            content={'Labels.exploreCourtScreen.Getting_There'}
            style={styles.aboutCourt}
          />

          <View style={styles.map}>
            <CustomMap
              location={location}
              isFullScreenMap={true}
              radius={MapRadius}
            />
          </View>
          <Text content={CourtInfo.full_address} style={styles.h3} />
        </View>
      </ScrollView>
      <View style={styles.bottomSpace}>
        <OnboardingFooter
          backTitle={'Buttons.BACK'}
          nextTitle={'Buttons.DIRECTIONS'}
          onBackPress={() => navigation.goBack()}
          onNextPress={() =>
            openMap(
              CourtInfo.latitude,
              CourtInfo.longitude,
              CourtInfo.full_address,
            )
          }
        />
      </View>
    </SafeAreaView>
  );
};

export default CourtsInfo;
