// src/utils/maskUtils.js

export const maskEmail = (email) => {
  if (!email) return '';
  const [name, domain] = email.split("@");
  if (!name || !domain) return email;

  const maskedName = name.length > 2
    ? name[0] + "*".repeat(name.length - 2) + name.slice(-1)
    : name[0] + "*";

  return `${maskedName}@${domain}`;
};

export const maskPhone = (phone) => {
  if (!phone) return '';
  return phone.replace(/(\d{2})\d{6}(\d{2})/, "$1******$2");
};
