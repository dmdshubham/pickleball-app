import React, { useState } from 'react';
import { FlatList, SafeAreaView, View } from 'react-native';
import { EventTourneyStyles } from './styles';
import { EventTourneyList } from './EventTourneyItem';
import CustomDropdown from '@components/CustomDropdown';
import { eventsDropdownOptions } from '@utils/commonUtils';
import { EventLeagueList } from './EventLeagueItem';
import { CountString } from '@constants/common';
import { DropdownItemProps } from '@components/CustomDropdown/Types';

const EventsTourney = () => {
  const [selectedOption, setSelectedOption] = useState<DropdownItemProps>(
    eventsDropdownOptions[0],
  );

  const renderList = ({ item }: { item: DropdownItemProps }) => {
    if (item?.id === CountString.count1) {
      return <EventTourneyList />;
    } else {
      return <EventLeagueList selectedItem={selectedOption} />;
    }
  };

  return (
    <View style={EventTourneyStyles.container}>
      <SafeAreaView style={EventTourneyStyles.container}>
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
      </SafeAreaView>
    </View>
  );
};

export default EventsTourney;
