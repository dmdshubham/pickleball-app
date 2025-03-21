import { LimeGreenCrossIcon, Search } from '@assets/images';
import Input from '@components/TextInput';
import { Color, Fonts, Spacing } from '@constants/common';
import { useTheme } from '@styles/theme/ThemeProvider';
import React, { useEffect, useRef, useState } from 'react';
import { Pressable } from 'react-native';
import { createStyle } from './styles';
interface SearchBarProps {
  searchText: string;
  handleSearch: (text: string) => void;
  placeHolder: string;
  autoFocus?: boolean;
  isNumberAccept?: boolean;
}

const SearchBar = ({
  searchText,
  handleSearch,
  placeHolder,
  autoFocus = false,
  isNumberAccept,
}: SearchBarProps) => {
  const searchInputRef = useRef(null);
  const [searchVal, setSearchVal] = useState(searchText);
  useEffect(() => {
    if (searchInputRef.current && autoFocus) {
      searchInputRef.current.focus();
    }
  }, [searchText]);

  const clearSearch = () => {
    setSearchVal('');
    handleSearch('');
  };

  const onChangeText = (text: string) => {
    const q = text.replace(/[.*+?^!-@~_${}()|[\]\\]/g, '');
    if (isNumberAccept) {
      setSearchVal(text);
    } else {
      setSearchVal(q);
    }
    handleSearch(q?.trim());
  };

  const onSearchComplete = () => {
    const trimmedText = searchVal.replace(/^\s+|\s+$/g, '');
    handleSearch(trimmedText);
  };
  const { theme } = useTheme();
  const styles = createStyle(theme);

  return (
    <Input
      ref={searchInputRef}
      placeholder={placeHolder}
      value={searchVal}
      onChangeText={onChangeText}
      onSubmitEditing={onSearchComplete}
      placeholderTextColor={Color.dimGray}
      inputStyle={[styles.inputTxt, { color: Color.white }]}
      rightImageComponent={
        searchVal ? (
          <Pressable onPress={clearSearch}>
            <LimeGreenCrossIcon color={theme.colors.linkColor} />
          </Pressable>
        ) : (
          <Search color={theme.colors.linkColor} />
        )
      }
      style={[styles.borderWidth0, { color: Color.white }]}
      containerStyle={styles.containerStyle}
    />
  );
};

export default SearchBar;
