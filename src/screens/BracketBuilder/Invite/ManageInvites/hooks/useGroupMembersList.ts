import { useState } from 'react';
import { getGroupMemberListApi } from '@apis/Services/userProfileService';
import { GroupWithMembers } from '../Types';

export function useGroupMembersList() {
  const [members, setMembers] = useState<GroupWithMembers[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchGroupMembers = async (groupId: number) => {
    setLoading(true);
    try {
      const response = await getGroupMemberListApi({groupId});
      setMembers(response);
    } catch (error) {
      setMembers([]);
    }
    finally {
      setLoading(false);
    }
  };

  return { members, loading, fetchGroupMembers };
}
