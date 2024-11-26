import { LimeGreenCrossIcon, Search } from '@assets/images';
import Input from '@components/TextInput';
import { Color, Spacing } from '@constants/common';
import React, { useEffect, useRef, useState } from 'react';
import { Pressable } from 'react-native';
interface SearchBarProps {
  searchText: string;
  handleSearch: (text: string) => void;
  placeHolder: string;
  autoFocus?: boolean;
}

const SearchBar = ({
  searchText,
  handleSearch,
  placeHolder,
  autoFocus = false,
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
    setSearchVal(q);
    handleSearch(q);
  };

  const onSearchComplete = () => {
    const trimmedText = searchVal.replace(/^\s+|\s+$/g, '');
    handleSearch(trimmedText);
  };

  return (
    <Input
      ref={searchInputRef}
      placeholder={placeHolder}
      value={searchVal}
      onChangeText={onChangeText}
      onSubmitEditing={onSearchComplete}
      placeholderTextColor={Color.dimGray}
      inputStyle={{ paddingRight: Spacing.xxLarge3 }}
      rightImageComponent={
        searchVal ? (
          <Pressable onPress={clearSearch}>
            <LimeGreenCrossIcon />
          </Pressable>
        ) : (
          <Search />
        )
      }
    />
  );
};

export default SearchBar;
