export const maskEmail = (email) => {
  if (!email) return '';

  const [name, domain] = email.split('@');
  if (!name || !domain) return email;

  const maskedEmail = `${name[0]}******@******`;
  return maskedEmail;
};

export const maskPhone = (phone) => {
  if (!phone) return '';
  return String(phone).replace(/(\d{2})\d{6}(\d{2})/, "$1******$2");
};
