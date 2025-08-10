export function validateEmail(email: string): boolean {
  const re = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;
  return re.test(email);
}

export function validateUsername(username: string): boolean {
  return username.length >= 3 && username.length <= 50;
}