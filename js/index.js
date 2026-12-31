/**
 * Structural validation of South African ID numbers: format, date of birth, gender digits,
 * citizenship digit and the Luhn check digit. It does not look anything up: a number can pass
 * every check here and still not belong to a real person. Zero dependencies.
 */

const CITIZENSHIP = { 0: 'citizen', 1: 'permanent_resident', 2: 'refugee' };

function luhnValid(id) {
  let sum = 0;
  for (let i = 0; i < 13; i++) {
    let digit = id.charCodeAt(i) - 48;
    if (i % 2 === 1) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
  }
  return sum % 10 === 0;
}

function daysInMonth(year, month) {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

/**
 * @param {string} input ID number; spaces and dashes are ignored
 * @param {{ today?: Date }} [options] reference date for the century and age (defaults to now)
 */
export function validateSaId(input, options = {}) {
  const id = String(input ?? '').replace(/[\s-]/g, '');
  const fail = (reason) => ({ valid: false, reason, dateOfBirth: null, age: null, gender: null, citizenship: null });

  if (!/^\d{13}$/.test(id)) return fail('format');

  const today = options.today ?? new Date();
  const yy = Number(id.slice(0, 2));
  const month = Number(id.slice(2, 4));
  const day = Number(id.slice(4, 6));
  let year = yy <= today.getUTCFullYear() % 100 ? 2000 + yy : 1900 + yy;
  if (month < 1 || month > 12 || day < 1 || day > daysInMonth(year, month)) return fail('date_of_birth');

  const todayMonth = today.getUTCMonth() + 1;
  const birthdayAhead = todayMonth < month || (todayMonth === month && today.getUTCDate() < day);
  // Nobody is born in the future, so a date later this year belongs to someone born a century earlier.
  if (year === today.getUTCFullYear() && birthdayAhead) year -= 100;

  const dateOfBirth = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  const age = today.getUTCFullYear() - year - (birthdayAhead ? 1 : 0);

  const citizenship = CITIZENSHIP[Number(id[10])];
  if (!citizenship) return fail('citizenship');
  if (!luhnValid(id)) return fail('checksum');

  return { valid: true, reason: null, dateOfBirth, age, gender: Number(id[6]) <= 4 ? 'female' : 'male', citizenship };
}

/** True when the number passes every structural check. */
export const isValidSaId = (input, options) => validateSaId(input, options).valid;
