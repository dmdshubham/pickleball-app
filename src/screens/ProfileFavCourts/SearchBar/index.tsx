import { Search } from '@assets/images';
import Input from '@components/TextInput';
import { Color } from '@constants/common';
import { Placeholders } from '@constants/labels';
import React, { useEffect, useRef } from 'react';

interface SearchBarProps {
  searchText: string, 
  handleSearch: () => void
}

const SearchBar = React.memo(({ searchText, handleSearch }: SearchBarProps) => {
  const searchInputRef = useRef(null);

  useEffect(() => {
    if (searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchText]);

  return (
    <Input
      ref={searchInputRef}
      placeholder={Placeholders.SEARCH_COURT}
      value={searchText}
      onChangeText={handleSearch}
      placeholderTextColor={Color.dimGray}
      rightImageComponent={<Search />}
    />
  );
});

export default SearchBar;
