import React, { useState } from 'react';

import { FileViewer, useSendbirdChat } from '@sendbird/uikit-react-native';
import type { SendbirdFileMessage } from '@sendbird/uikit-utils';
import { goBack } from '@utils/navUtils';

const FileViewerScreen = ({ route }) => {
  const { sdk } = useSendbirdChat();
  const { params } = route;
  const [fileMessage] = useState(
    () =>
      sdk.message.buildMessageFromSerializedData(
        params.serializedFileMessage,
      ) as SendbirdFileMessage,
  );
  return (
    <FileViewer
      fileMessage={fileMessage}
      onClose={goBack}
      deleteMessage={params.deleteMessage}
    />
  );
};

export default FileViewerScreen;
