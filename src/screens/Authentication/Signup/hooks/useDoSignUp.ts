import { InputFieldError } from '@constants/labels';
import { useValidEmail } from '@redux/hooks/useValidEmail';

export const doSignup = async ({ emailVal, nameVal, surNameVal, setSrror }) => {
  const { emailLookUp, loading, error, data } = useValidEmail();
  if (emailVal == '') {
    setSrror(InputFieldError.EMPTY_EMAIL);
  } else if (nameVal === '') {
    setSrror(InputFieldError.EMPTY_NAME);
  } else if (surNameVal === '') {
    setSrror(InputFieldError.EMPTY_SURNAME);
  }
  console.log('here');

  emailLookUp(emailVal);
};
