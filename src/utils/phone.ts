import type { Rule } from "antd/es/form";

// Slovak phone numbers.
//
// A Slovak number has 9 digits after the country code (+421) or the national trunk prefix (0):
//   mobile    9xx xxx xxx   (0900 premium-rate numbers are not accepted)
//   landline  2 xxxx xxxx (Bratislava), 3x / 4x / 5x xxx xxxx (other regions)
//
// Accepted as typed, with spaces, "-", "/", "." and brackets between the digits:
//   0911 123 456 · 0911123456 · +421 911 123 456 · 00421 911 123 456 · 421911123456
//   02/1234 5678 · +421 (0) 911 123 456
// The 9 digits without the leading 0 (911 123 456) are accepted too, because profiles saved before
// this check were stored that way and must stay editable.
const NATIONAL_NUMBER = /^(?:9(?!00)\d{8}|[2-5]\d{8})$/;
const ALLOWED_CHARACTERS = /^\+?[\d\s()\-/.]+$/;

// "0911 123 456" → "911123456" (the 9 national digits), or null when it is not a Slovak number.
export const slovakNationalNumber = (value: string): string | null => {
  const text = value.trim();
  if (!ALLOWED_CHARACTERS.test(text)) return null; // letters, a "+" in the middle, ...

  const digits = text.replace(/\D/g, "");
  const afterCountryCode = (rest: string) => (rest.startsWith("0") ? rest.slice(1) : rest); // "+421 (0) 911…"

  let national: string;
  if (text.startsWith("+")) {
    if (!digits.startsWith("421")) return null; // a foreign number
    national = afterCountryCode(digits.slice(3));
  } else if (digits.startsWith("00421")) {
    national = afterCountryCode(digits.slice(5));
  } else if (digits.startsWith("421") && digits.length === 12) {
    national = digits.slice(3); // 421911123456, typed without "+"
  } else if (digits.startsWith("0")) {
    national = digits.slice(1);
  } else {
    national = digits; // 911123456
  }

  return NATIONAL_NUMBER.test(national) ? national : null;
};

export const isValidSlovakPhone = (value: string) => slovakNationalNumber(value) !== null;

// Ant Design form rules for a phone field. The value itself is left exactly as the user typed it:
// this only checks it.
// Use { required: false } for an optional field: an empty value is accepted, anything typed is checked.
export const slovakPhoneRules = ({ required = true }: { required?: boolean } = {}): Rule[] => [
  // required: "Phone number is required"
  ...(required ? [{ required: true, message: "Telefónne číslo je povinné" }] : []),
  {
    validator: (_rule, value) => {
      if (value === undefined || value === null || value === "") return Promise.resolve(); // "required" handles empty
      if (isValidSlovakPhone(String(value))) return Promise.resolve();
      // "Enter a valid Slovak phone number, e.g. 0911 123 456 or +421 911 123 456"
      return Promise.reject(new Error("Zadajte platné slovenské telefónne číslo, napr. 0911 123 456 alebo +421 911 123 456"));
    },
  },
];
