import { ArrowRight, CalendarImg } from '@assets/images';
import Text from '@components/Text';
import { Color, Height, Width } from '@constants/common';
import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { HeaderProps } from '../type';
import { styles } from './style';

const TabWithIconAndCalendar: React.FC<HeaderProps> = ({
  datetime,
  tabs,
  onTabPress,
  activeTabId,
  containerStyle,
}) => {
  return (
    <View style={containerStyle}>
      {datetime && (
        <View style={styles.dateContainer}>
          <CalendarImg
            color={Color.white}
            height={Height.height20}
            width={Width.width20}
          />
          <Text content={datetime} style={styles.dateText} />
          <ArrowRight />
        </View>
      )}
      <View style={styles.tabsContainer}>
        {tabs.map(tab => (
          <TouchableOpacity
            key={tab.id}
            style={[
              styles.tab,
              activeTabId === tab.id && styles.activeTab,
              { width: `${Height.height95 / tabs.length}%` },
            ]}
            onPress={() => onTabPress(tab.id)}>
            {tab.icon && (
              <View>
                {React.cloneElement(tab.icon, {
                  height: Height.height24,
                  width: Width.width26,
                  color:
                    activeTabId === tab.id ? Color.chineseBlack : Color.white,
                })}
              </View>
            )}
            <Text
              content={tab.label}
              style={[
                styles.tabLabel,
                activeTabId === tab.id && styles.activeTabLabel,
              ]}
            />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

export default TabWithIconAndCalendar;
