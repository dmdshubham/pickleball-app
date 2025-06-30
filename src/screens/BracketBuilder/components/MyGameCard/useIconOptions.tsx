// useIconOptions.ts

import {
  DeleteTrashIcon,
  DuplicateIcon,
  EditIconPencil,
  UsersIcon,
} from '@assets/images';
import { useTheme } from '@styles/theme/ThemeProvider';

export const useIconOptions = ({
  isOrganizer,
  isNeverRepeated,
}: {
  isOrganizer: boolean;
  isNeverRepeated: boolean;
}) => {
  const { theme } = useTheme();

  if (isOrganizer) {
    if (isNeverRepeated) {
      return [
        {
          title: 'Labels.brackets.edit',
          icon: <EditIconPencil color={theme.colors.primary} />,
          value: 'Edit',
        },
        {
          title: 'Labels.brackets.duplicate',
          icon: <DuplicateIcon color={theme.colors.primary} />,
          value: 'Duplicate',
        },
        {
          title: 'Labels.brackets.delete',
          icon: <DeleteTrashIcon pathFill={theme.colors.primary} />,
          value: 'Delete',
        },
      ];
    } else {
      return [
        {
          title: 'Labels.brackets.allGameDays',
          icon: <UsersIcon color={theme.colors.primary} />,
          value: 'Game Day',
        },
        {
          title: 'Labels.brackets.edit',
          icon: <EditIconPencil color={theme.colors.primary} />,
          value: 'Edit',
        },
        {
          title: 'Labels.brackets.duplicate',
          icon: <DuplicateIcon color={theme.colors.primary} />,
          value: 'Duplicate',
        },
        {
          title: 'Labels.brackets.delete',
          icon: <DeleteTrashIcon pathFill={theme.colors.primary} />,
          value: 'Delete',
        },
      ];
    }
  } else {
    return [
      {
        title: 'Labels.brackets.allGameDays',
        icon: <UsersIcon color={theme.colors.primary} />,
        value: 'Game Day',
      },
    ];
  }
};
