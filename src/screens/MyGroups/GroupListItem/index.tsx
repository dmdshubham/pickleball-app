import React from 'react';
import { MyGroupItemProps } from '@components/MyGroupCard/Types';
import MyGroupCard from '@components/MyGroupCard';
import { createStyles } from '../styles';

const GroupListItem = ({
  item,
  index,
  theme,
}: {
  item: MyGroupItemProps;
  index: number;
}) => {
  const MyGroupsStyles = createStyles(theme);
  return (
    <MyGroupCard
      key={index}
      customStyle={MyGroupsStyles.listItemStyle}
      logoStyle={MyGroupsStyles.itemBannerStyle}
      imageViewStyle={MyGroupsStyles.imageViewStyle}
      {...item}
    />
  );
};

export default GroupListItem;
