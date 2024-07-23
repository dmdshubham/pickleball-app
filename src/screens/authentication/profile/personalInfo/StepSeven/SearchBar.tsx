import { Search } from "@assets/images";
import Input from "@components/TextInput";
import { Color } from "@constants/common";
import { Placeholders } from "@constants/labels";
import React, { useEffect, useRef } from "react";

const SearchBar = React.memo(({ searchText, handleSearch }) => {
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

  export default SearchBar