import { View, FlatList } from 'react-native';
import { styles } from './styles';
import Text from '@components/Text';
import { useState, useRef } from 'react';
import { CourtNameNumberViewProps } from './Types/Types';

const CourtNameNumberView = ({
  min = 0,
  max = 49,
  label = 'Labels.addCourt.Number',
  onValueChange,
}: CourtNameNumberViewProps) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const flatListRef = useRef(null);
  const courtNumberList = Array.from(
    { length: max - min + 1 },
    (_, i) => min + i,
  );
  const ITEM_HEIGHT = 50;

  const handleScroll = event => {
    const offsetY = event.nativeEvent.contentOffset.y;
    const index = Math.round(offsetY / ITEM_HEIGHT);
    if (
      index !== selectedIndex &&
      index >= 0 &&
      index < courtNumberList.length
    ) {
      setSelectedIndex(index);
      onValueChange(courtNumberList[index]);
    }
  };

  const renderNumberListItem = (item, index) => {
    return (
      <View style={[styles.item]}>
        <Text
          content={item.toString()}
          style={[
            styles.itemText,
            selectedIndex === index && styles.selectedItemText,
          ]}
        />
      </View>
    );
  };

  const renderNumberView = () => {
    return (
      <View style={styles.numberContainer}>
        <FlatList
          ref={flatListRef}
          data={courtNumberList}
          keyExtractor={item => item.toString()}
          renderItem={({ item, index }) => renderNumberListItem(item, index)}
          showsVerticalScrollIndicator={false}
          snapToInterval={ITEM_HEIGHT}
          decelerationRate="fast"
          onScroll={handleScroll}
          getItemLayout={(data, index) => ({
            length: ITEM_HEIGHT,
            offset: ITEM_HEIGHT * index,
            index,
          })}
          nestedScrollEnabled={true}
          contentContainerStyle={styles.numberContentContainer}
        />
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Text content={label} style={styles.courtName} />
      <View style={styles.numberView}>{renderNumberView()}</View>
    </View>
  );
};

export default CourtNameNumberView;
