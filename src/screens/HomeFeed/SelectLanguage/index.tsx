import ActivityIndicatorComponent from '@components/ActivityIndicator';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import Header from '@components/Header';
import { Labels } from '@constants/labels';
import { goBack } from '@utils/navUtils';
import { FlatList } from 'react-native-gesture-handler';
import languageListData from '../../../data/languageList.json';
import RenderLanguageList from './RenderLanguageList';
import globalStyles from '@styles/globalStyles';
import { useState } from 'react';

const SelectLanguage = () => {
  const [languageList, setLanguageList] = useState(languageListData);

  const selectItem = (language: string) => {
    languageListData.forEach(item => {
      item.isSelect = item.language === language;
    });
    setLanguageList([...languageListData]);
  };

  return (
    <CommonSafeAreaView>
      <Header title={Labels.myAccount.selectLanguage} goBack={goBack} />
      <ActivityIndicatorComponent visible={false} />
      <FlatList
        style={globalStyles.marginTop24}
        data={languageList}
        renderItem={({ item }) => RenderLanguageList({ item, selectItem })}
        keyExtractor={({ item }) => item?.id + ''}
      />
    </CommonSafeAreaView>
  );
};

export default SelectLanguage;
