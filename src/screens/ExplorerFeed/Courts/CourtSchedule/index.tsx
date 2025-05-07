import Text from '@components/Text';
import { scheduleCourt } from '../../../../data/DummyDataList';
import React, { useEffect, useState } from 'react';
import { FlatList, SafeAreaView, ScrollView, View } from 'react-native';
import { styles } from './style';
import {
  ButtonRole,
  Color,
  Fonts,
  FontSizes,
  FontWeight,
  Percentages,
  Spacing,
} from '@constants/common';
import globalStyles from '@styles/globalStyles';
import Button from '@components/Button';
import ComingSoonModal from '@components/ComingSoonModal';
import NoCourtIcon from '@assets/images/court/noCourt';
import { navigate } from '@utils/navUtils';
import { ADD_COURT_NAVIGATOR, SCHEDULE_COURT } from '@constants/screens';
import { getLocationByID } from '@apis/Services/courtsApiService';
import { CourtDetails } from '../types';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { formatTimeWithZone } from '@utils/commonUtils';
import { LocationAvailability } from '@screens/AddNewCourt/CreateSchedule/type';
import { useSelector } from 'react-redux';
import { RootState } from '@redux/store';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';

const CourtSchedule = ({ courtId, setIsEditEnable, setIsShareEnable }) => {
  const [courtDetails, setCourtDetails] = useState<CourtDetails>();
  const [locationData, setLocationData] = useState<CourtDetails>();
  const [isLoading, setIsLoading] = useState(true);

  const { userData } = useSelector(
    (state: RootState) => state?.reducer?.getUserDetails,
  );

  useEffect(() => {
    const fetchLocationDetails = async () => {
      try {
        const data = await getLocationByID(courtId);
        const locationData = data?.location?.[0];
        setLocationData(locationData);
        const availabilitiesByDayArray =
          locationData?.location_availabilities?.reduce((acc, availability) => {
            const { day } = availability;
            let group = acc.find(group => group[0]?.day === day);
            if (group) {
              group.push(availability);
            } else {
              acc.push([availability]);
            }
            return acc;
          }, [] as LocationAvailability[][]);

        setCourtDetails(availabilitiesByDayArray);
      } catch (err) {
        sentryCaptureException(err, sentryEvents.GET_LOCATION_DETAILS);
      } finally {
        setIsLoading(false);
      }
    };
    setIsEditEnable(false);
    setIsShareEnable(false);
    fetchLocationDetails();
  }, [courtId]);

  const renderSchedule = ({ item }) => {
    return (
      <View style={styles.constainerBg}>
        <View style={styles.headerContainer}>
          <Text
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontMedium1}
            style={globalStyles.header3}
            content={item?.[0]?.day}
          />
        </View>
        <View style={styles.itemContainer}>
          {item?.map(time => (
            <Text
              key={time?.ID}
              fontFamily={Fonts.workSansMedium}
              fontSize={FontSizes.fontMedium1}
              style={globalStyles.header3}
              content={
                formatTimeWithZone(time?.start_time) +
                ' - ' +
                formatTimeWithZone(time?.end_time)
              }
            />
          ))}
        </View>
      </View>
    );
  };

  const handleCreateCourt = () => {
    navigate(ADD_COURT_NAVIGATOR, {
      screen: SCHEDULE_COURT,
      params: {
        courtId: courtId,
        locationAvailabilities: locationData?.location_availabilities,
        isEdit: false,
      },
    });
  };
  const handleEditCourt = () => {
    navigate(ADD_COURT_NAVIGATOR, {
      screen: SCHEDULE_COURT,
      params: {
        courtId: courtId,
        locationAvailabilities: locationData?.location_availabilities,
        isEdit: true,
      },
    });
  };

  return (
    <CommonSafeAreaView style={styles.container}>
      {isLoading ? (
        <ActivityIndicatorComponent
          visible={isLoading}
          withModal={false}
          style={globalStyles.flex1}
        />
      ) : (
        <>
          {courtDetails ? (
            <View style={globalStyles.flex1}>
              <FlatList
                data={courtDetails}
                extraData={courtDetails}
                scrollEnabled={true}
                showsVerticalScrollIndicator={false}
                renderItem={renderSchedule}
                contentContainerStyle={styles.gap12}
              />
              {userData?.uuid === locationData?.owner_uuid && (
                <View style={styles.editButtonAlign}>
                  <Button
                    title={'Labels.exploreScreen.editCourtSchedule'}
                    role={ButtonRole.transparentContainerYellow}
                    color={Color.white}
                    onPress={() => handleEditCourt()}
                    style={styles.buttonPadding}
                  />
                </View>
              )}
            </View>
          ) : (
            <View>
              <View style={styles.contentContainer}>
                <Text
                  fontSize={FontSizes.fontLarge2}
                  lineHeight={Spacing.xLarge3}
                  fontFamily={Fonts.workSansMedium}
                  fontWeight={FontWeight.semiBold}
                  content="Labels.addCourt.scheduleTitle"
                />
                {userData?.uuid === locationData?.owner_uuid && (
                  <Text
                    style={styles.marginTop4}
                    content="Labels.addCourt.scheduleSubTitle"
                  />
                )}

                <NoCourtIcon />
              </View>
              {userData?.uuid === locationData?.owner_uuid && (
                <View style={styles.editButtonAlign}>
                  <Button
                    title={'Labels.exploreScreen.createSchedule'}
                    role={ButtonRole.transparentContainerYellow}
                    color={Color.white}
                    onPress={() => handleCreateCourt()}
                    style={styles.buttonPadding}
                  />
                </View>
              )}
            </View>
          )}
        </>
      )}
    </CommonSafeAreaView>
  );
};

export default CourtSchedule;
