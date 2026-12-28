import { PRIVATE_DINING_FORMATS, type PrivateDiningFormat } from '../data/periyar.ts';

export interface VisitFormValues {
  date: string;
  time: string;
  guests: number;
  name: string;
  notes?: string;
}

export interface PrivateDiningFormValues {
  format: PrivateDiningFormat['id'];
  date: string;
  guests: number;
  name: string;
  email: string;
  notes?: string;
}

export interface ValidationResult<TField extends string> {
  isValid: boolean;
  errors: Partial<Record<TField, string>>;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const ISO_DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

export function isValidEmail(email: string): boolean {
  return EMAIL_REGEX.test(email.trim());
}

export function isClosedIsoDate(isoDate: string): boolean {
  if (!ISO_DATE_REGEX.test(isoDate)) return false;
  const [y, m, d] = isoDate.split('-').map(Number);
  const utcDate = new Date(Date.UTC(y, m - 1, d));
  return utcDate.getUTCDay() === 1;
}

export function validateName(name: string): string | null {
  const trimmed = name.trim();
  if (!trimmed) return 'Please enter your name.';
  if (trimmed.length < 2) return 'Name must be at least 2 characters.';
  if (trimmed.length > 100) return 'Name must be under 100 characters.';
  return null;
}

export function validateEmail(email: string): string | null {
  const trimmed = email.trim();
  if (!trimmed) return 'Please enter your email address.';
  if (!isValidEmail(trimmed)) return 'Please enter a valid email address.';
  return null;
}

export function validateGuestCount(
  guests: number,
  min: number,
  max: number
): string | null {
  if (!Number.isFinite(guests) || !Number.isInteger(guests)) {
    return 'Please select a valid guest count.';
  }
  if (guests < min) {
    return `Minimum party size is ${min} guest${min === 1 ? '' : 's'}.`;
  }
  if (guests > max) {
    return `Maximum party size here is ${max} guests.`;
  }
  return null;
}

export function validateVisitForm(
  values: VisitFormValues
): ValidationResult<'date' | 'time' | 'guests' | 'name'> {
  const errors: Partial<Record<'date' | 'time' | 'guests' | 'name', string>> = {};

  if (!values.date || !ISO_DATE_REGEX.test(values.date)) {
    errors.date = 'Please pick a date.';
  } else if (isClosedIsoDate(values.date)) {
    errors.date = 'We are closed on Mondays. Please pick another day.';
  }

  if (!values.time || !values.time.trim()) {
    errors.time = 'Please choose a time slot.';
  }

  const guestsError = validateGuestCount(values.guests, 1, 12);
  if (guestsError) {
    errors.guests = guestsError;
  }

  const nameError = validateName(values.name);
  if (nameError) {
    errors.name = nameError;
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validatePrivateDiningForm(
  values: PrivateDiningFormValues
): ValidationResult<'format' | 'date' | 'guests' | 'name' | 'email'> {
  const errors: Partial<
    Record<'format' | 'date' | 'guests' | 'name' | 'email', string>
  > = {};

  const formatSpec = PRIVATE_DINING_FORMATS.find((f) => f.id === values.format);
  if (!formatSpec) {
    errors.format = 'Please select a private dining format.';
  }

  if (!values.date || !ISO_DATE_REGEX.test(values.date)) {
    errors.date = 'Please pick a preferred date.';
  }

  const minGuests = formatSpec?.minGuests ?? 8;
  const maxGuests = formatSpec?.maxGuests ?? 70;
  const guestsError = validateGuestCount(values.guests, minGuests, maxGuests);
  if (guestsError) {
    errors.guests = guestsError;
  }

  const nameError = validateName(values.name);
  if (nameError) {
    errors.name = nameError;
  }

  const emailError = validateEmail(values.email);
  if (emailError) {
    errors.email = emailError;
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
