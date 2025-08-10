export const capitalize = (str: string) => {
  return str.charAt(0).toUpperCase() + str.slice(1);
};

export const slugify = (str: string) => {
  return str.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');
};

export const truncate = (str: string, length: number) => {
  return str.length > length ? str.substring(0, length - 3) + '...' : str;
};