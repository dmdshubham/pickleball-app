import { useEffect, useState } from 'react';
import { View } from 'react-native';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import Header from '@components/Header';
import { goBack } from '@utils/navUtils';
import { FlatList } from 'react-native-gesture-handler';
import languageListData from '../../../data/languageList.json';
import RenderLanguageList from './RenderLanguageList';
import { createStyles } from '../styles';
import i18n from './hooks/useChangeLanguage';
import Button from '@components/Button';
import { ButtonRole, Color, Keys } from '@constants/common';
import { retrieveData } from '@utils/authUtils';
import { createStyles as createStylesEvent } from '@screens/EventsTourney/styles';
import { useTheme } from '@styles/theme/ThemeProvider';

const SelectLanguage = () => {
  const [languageList, setLanguageList] = useState(languageListData);
  const [selectedCode, setSelectedCode] = useState(null);

  const { theme } = useTheme();
  const styles = createStyles(theme);
  const EventTourneyStyles = createStylesEvent(theme);

  useEffect(() => {
    const fetchSelectedLanguage = async () => {
      const storedLang = await retrieveData(Keys.LANGUAGE);
      selectItem(storedLang);
    };
    fetchSelectedLanguage();
  }, []);
  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };
  const handleOnSave = () => {
    changeLanguage(selectedCode);
    goBack();
  };
  const selectItem = (code: string) => {
    setSelectedCode(code);
    languageListData.forEach(item => {
      item.isSelect = item.code === code;
    });
    setLanguageList([...languageListData]);
  };

  return (
    <View style={EventTourneyStyles.container}>
      <CommonSafeAreaView style={EventTourneyStyles.container}>
        <Header
          title={'Buttons.BACK'}
          goBack={goBack}
          titleStyle={[
            EventTourneyStyles.headerTitle,
            EventTourneyStyles.smallMarginLeft,
          ]}
          containerStyle={EventTourneyStyles.headerContainer}
        />
        <View style={[styles.padding24, EventTourneyStyles.innerView]}>
          <ActivityIndicatorComponent visible={false} />
          <FlatList
            data={languageList}
            renderItem={({ item }) => RenderLanguageList({ item, selectItem })}
            showsVerticalScrollIndicator={false}
            keyExtractor={({ item }) => item?.id + ''}
          />
        </View>
        <View style={styles.saveStyle}>
          <Button
            title={'Buttons.SAVE'}
            role={selectedCode ? ButtonRole.primary : ButtonRole.default}
            color={Color.black}
            onPress={handleOnSave}
          />
        </View>
      </CommonSafeAreaView>
    </View>
  );
};

export default SelectLanguage;
