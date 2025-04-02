import {
  ArrowCircleLeft,
  ArrowCircleRight,
  CalendarImg,
} from '@assets/images';
import Text from '@components/Text';
import { Color, Height, IconSize, Opacity, Width } from '@constants/common';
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
  onPressDate,
  disabled,
  onPressLeftArrow,
  onPressRightArrow,
  disabledLeftArrow,
  disabledRightArrow,
}) => {
  return (
    <View style={containerStyle}>
      {datetime && (
        <View style={styles.rowContainerStyle}>
          {!disabled && (
            <TouchableOpacity
              activeOpacity={Opacity.opacity8}
              onPress={() => onPressLeftArrow && onPressLeftArrow()}
              disabled={disabledLeftArrow}>
              <ArrowCircleLeft
                RectStroke={
                  disabledLeftArrow ? Color.dimGray : Color.arcticLime
                }
                width={IconSize.iconSize40}
                height={IconSize.iconSize40}
              />
            </TouchableOpacity>
          )}
          <TouchableOpacity
            activeOpacity={Opacity.opacity8}
            disabled={disabled}
            style={[styles.dateContainer, disabled && styles.buttonWidth]}
            onPress={onPressDate}>
            <CalendarImg
              color={Color.white}
              height={Height.height20}
              width={Width.width20}
            />
            <Text content={datetime} style={styles.dateText} />
          </TouchableOpacity>
          {!disabled && (
            <TouchableOpacity
              onPress={() => onPressRightArrow && onPressRightArrow()}
              disabled={disabledRightArrow}
              activeOpacity={Opacity.opacity8}>
              <ArrowCircleRight
                RectStroke={
                  disabledRightArrow ? Color.dimGray : Color.arcticLime
                }
                width={IconSize.iconSize40}
                height={IconSize.iconSize40}
              />
            </TouchableOpacity>
          )}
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
