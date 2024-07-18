export const calculatePasswordStrength = (password: string) => {
  let strength = 0;
  if (password.length > 5) {strength += 1;}
  if (password.length > 10) {strength += 1;}
  if (/[A-Z]/.test(password)) {strength += 1;}
  if (/[0-9]/.test(password)) {strength += 1;}
  if (/[^A-Za-z0-9]/.test(password)) {strength += 1;}
  return strength;
};

export const calculateRadiusInMeter = (radius: number) => radius * 1609.34; // 1 mile = 1609.34 mtrs
