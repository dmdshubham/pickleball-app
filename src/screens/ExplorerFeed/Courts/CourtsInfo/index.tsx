import {
  View,
  ImageBackground,
  TouchableOpacity,
  FlatList,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import {
  CheckMarkLime,
  FavouriteUnselected,
  Phone,
  WebSite,
} from '@assets/images';
import Text from '@components/Text';
import OnboardingFooter from '@components/Footer/Onboarding';
import { styles } from './styles';
import { Buttons, Labels } from '@constants/labels';
import { ReactNode, useState } from 'react';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { courtItems, CourtInfo } from '../../../../data/DummyDataList';
import { getCourtAvailabilityMessage } from '@utils/commonUtils';
import { Color, Fonts, FontSizes, MapRadius } from '@constants/common';
import CustomMap from '@components/CustomMap';
import { LocationDeltas } from '@enums/ENUM';

interface AmenitiesListProps {
  icon: ReactNode;
  title: string;
}

const CourtsInfo = () => {
  const [location, setLocation] = useState({
    latitude: CourtInfo.latitude,
    longitude: CourtInfo.longitude,
    latitudeDelta: LocationDeltas.LATITUDE_DELTA,
    longitudeDelta: LocationDeltas.LONGITUDE_DELTA,
  });

  const navigation = useNavigation<NavigationProp>();

  const renderAmenities = (item: AmenitiesListProps) => (
    <View style={styles.listItem}>
      <View style={styles.amenitiesListIconContainer}>{item.icon}</View>
      <Text content={item.title} style={styles.itemText} />
    </View>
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
              content={`${getCourtAvailabilityMessage(CourtInfo)} • 34 km`}
              links={[
                {
                  text: Labels.common.Open,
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
            <Text
              style={styles.title}
              content={CourtInfo.court_name}
            />
          </View>

          <View style={styles.courtInfo}>
            <Text style={styles.courtsCount} content={CourtInfo.badges} />
          </View>

          <View style={styles.courtItemContainer}>
            <FlatList
              data={courtItems}
              keyExtractor={item => item.id}
              renderItem={({ item }) => renderAmenities(item)}
            />
          </View>

          <View style={styles.horizontalRule} />

          <Text content={Labels.exploreCourtScreen.About_This_Court} style={styles.aboutCourt} />
          <Text content={Labels.exploreCourtScreen.Business_Hrs} style={styles.h3} />
          <Text content={Labels.exploreCourtScreen.Amenities} style={[styles.h3, { marginBottom: 8 }]} />
          {CourtInfo.amenities.map((item, index) => (
            <View
              key={index}
              style={styles.amenitiesData}>
              <CheckMarkLime />
              <Text
                key={index}
                content={item}
                style={styles.amenitiesContent}
              />
            </View>
          ))}
          <Text content={Labels.exploreCourtScreen.Contact} style={styles.h3} />

          <View
            style={styles.contactRow}>
            <WebSite/>
            <Text
              content={CourtInfo.website}
              style={styles.contactContent}
            />
          </View>
          <View style={styles.contactRow}>
            <Phone/>
            <Text
              content={CourtInfo.phone}
              style={styles.contactContent}
            />
          </View>

          <View style={styles.horizontalRule} />

          <Text content={Labels.exploreCourtScreen.Getting_There} style={styles.aboutCourt} />
          <View style={styles.map}>
            <CustomMap
              location={location}
              isFullScreenMap={false}
              radius={MapRadius}
            />
          </View>
          <Text content={CourtInfo.full_address} style={styles.h3}/>
        </View>
      </ScrollView>
      <View style={styles.bottomSpace}>
        <OnboardingFooter
          backTitle={Buttons.BACK}
          nextTitle={Buttons.DIRECTIONS}
          onBackPress={() => navigation.goBack()}
          onNextPress={() => {}}
        />
      </View>
    </SafeAreaView>
  );
};

export default CourtsInfo;
