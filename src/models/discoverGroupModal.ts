import { DiscoverGroupList } from '../types/common';

export const updateDiscoverGroupListing = (data: DiscoverGroupList[]) => {
  const filterGroupListing = data
    .filter(
      item => !item.is_private && item?.channel_url !== '' && !item?.is_member,
    )
    .map(item => {
      return {
        channel_url: item?.channel_url ?? '',
        created_at: item?.created_at ?? '',
        created_by_uuid: item?.created_by_uuid ?? '',
        group_description: item?.group_description ?? '',
        group_image: item?.group_image ?? '',
        group_name: item?.group_name ?? '',
        id: item?.id ?? '',
        isMember: item?.is_member,
        is_private: item?.is_private,
        joining_code: item?.joining_code ?? '',
        locations: item?.locations ?? null,
        skill_max_level: item?.skill_max_level ?? null,
        skill_min_level: item?.skill_min_level ?? null,
        updated_at: item?.updated_at ?? '',
        total_member: item?.total_member ?? 0,
        is_trending: item?.is_trending,
      };
    });
  return filterGroupListing;
};
