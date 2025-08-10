import moment from 'moment';

export const formatDate = (date: Date, format: string = 'YYYY-MM-DD') => {
  return moment(date).format(format);
};

export const addMinutes = (date: Date, minutes: number) => {
  return moment(date).add(minutes, 'minutes').toDate();
};

export const isBeforeNow = (date: Date) => {
  return moment(date).isBefore(moment());
};