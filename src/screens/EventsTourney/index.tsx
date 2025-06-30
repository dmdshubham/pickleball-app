import React, { useState } from 'react';
import { FlatList, View } from 'react-native';
import { createStyles } from './styles';
import { EventTourneyList } from './EventTourneyItem';
import CustomDropdown from '@components/CustomDropdown';
import { eventsDropdownOptions } from '@utils/commonUtils';
import { EventLeagueList } from './EventLeagueItem';
import { CountString } from '@constants/common';
import { DropdownItemProps } from '@components/CustomDropdown/Types';
import Header from '@components/Header';
import { goBack } from '@utils/navUtils';
import { useTranslation } from 'react-i18next';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { useTheme } from '@styles/theme/ThemeProvider';

const EventsTourney = ({
  isRefreshing = false,
  isShownHeader = true,
}: {
  isRefreshing?: boolean;
  isShownHeader?: boolean;
}) => {
  const { t } = useTranslation();
  const [selectedOption, setSelectedOption] = useState<DropdownItemProps>(
    eventsDropdownOptions[0],
  );

  const { theme } = useTheme();
  const EventTourneyStyles = createStyles(theme);

  const renderList = ({ item }: { item: DropdownItemProps }) => {
    if (item?.id === CountString.count1) {
      return <EventTourneyList selectedItem={selectedOption} />;
    } else {
      return <EventLeagueList selectedItem={selectedOption} />;
    }
  };

  return (
    <View style={EventTourneyStyles.container}>
      <CommonSafeAreaView style={EventTourneyStyles.container}>
        {isShownHeader ? (
          <Header
            goBack={goBack}
            title={t('Buttons.BACK')}
            titleStyle={EventTourneyStyles.headerTitle}
            containerStyle={EventTourneyStyles.headerContainer}
          />
        ) : null}
        <FlatList
          style={EventTourneyStyles.container}
          data={[selectedOption]}
          extraData={[selectedOption]}
          renderItem={renderList}
          ListHeaderComponent={
            <CustomDropdown
              items={eventsDropdownOptions}
              selectedItem={selectedOption}
              onSelectItem={setSelectedOption}
            />
          }
        />
      </CommonSafeAreaView>
    </View>
  );
};

export default EventsTourney;
