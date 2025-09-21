import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { getLocationByID } from '@apis/Services/courtsApiService';
import NoCourtIcon from '@assets/images/court/noCourt';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import Button from '@components/Button';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import Text from '@components/Text';
import {
  ButtonRole,
  Color,
  Fonts,
  FontSizes,
  FontWeight,
  Spacing,
} from '@constants/common';
import { ADD_COURT_NAVIGATOR, SCHEDULE_COURT } from '@constants/screens';
import { useFocusEffect } from '@react-navigation/native';
import { RootState } from '@redux/store';
import { LocationAvailability } from '@screens/AddNewCourt/CreateSchedule/type';
import globalStyles from '@styles/globalStyles';
import { formatTimeWithZone } from '@utils/commonUtils';
import { navigate } from '@utils/navUtils';
import React, { FC, useCallback, useState } from 'react';
import { FlatList, ListRenderItem, View } from 'react-native';
import { useSelector } from 'react-redux';
import { CourtDetails, CourtScheduleProps } from '../types';
import { createStyles } from './style';
import { useTheme } from '@styles/theme/ThemeProvider';

export type GroupedAvailability = LocationAvailability[];

const CourtSchedule: FC<CourtScheduleProps> = ({
  courtId,
  setIsEditEnable,
  setIsShareEnable,
  activeTabId,
}) => {
  const [courtDetails, setCourtDetails] = useState<CourtDetails>();
  const [locationData, setLocationData] = useState<CourtDetails>();
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const { userData } = useSelector(
    (state: RootState) => state?.reducer?.getUserDetails,
  );
  const hasUnlimitedAccess =
    !!userData?.role_permissions?.GAME_MAKER_UNLIMITED_ACCESS ||
    !!userData?.role_permissions?.GAME_MAKER_ADMIN;

  useFocusEffect(
    useCallback(() => {
      const fetchLocationDetails = async () => {
        try {
          const data = await getLocationByID(courtId);
          const locationData = data?.location?.[0];
          setLocationData(locationData);
          const availabilitiesByDayArray =
            locationData?.location_availabilities?.reduce(
              (acc, availability) => {
                const { day } = availability;
                let group = acc.find(group => group[0]?.day === day);
                if (group) {
                  group.push(availability);
                } else {
                  acc.push([availability]);
                }
                return acc;
              },
              [] as LocationAvailability[][],
            );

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
    }, [courtId, activeTabId]),
  );

  const renderSchedule: ListRenderItem<GroupedAvailability> = ({ item }) => (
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
    <CommonSafeAreaView>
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
              {(userData?.uuid === locationData?.owner_uuid ||
                hasUnlimitedAccess) && (
                  <View style={styles.editButtonAlign}>
                    <Button
                      color={theme.colors.text}
                      title={'Labels.exploreScreen.editCourtSchedule'}
                      role={ButtonRole.transparentContainerYellow}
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
              {(userData?.uuid === locationData?.owner_uuid ||
                hasUnlimitedAccess) && (
                  <View style={styles.editButtonAlign}>
                    <Button
                      color={theme.colors.text}
                      title={'Labels.exploreScreen.createSchedule'}
                      role={ButtonRole.transparentContainerYellow}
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
