import parsePhoneNumber, {
  getCountryCallingCode,
  isSupportedCountry,
  validatePhoneNumberLength,
} from "libphonenumber-js/max";

type PhoneResult =
  | { valid: true; national: string; dial: string; countryName: string }
  | { valid: false; error: string; tooLong?: boolean };

export function cleanPhoneInput(value: string) {
  return value
    .replace(/[٠-٩۰-۹]/g, (c) => String(c.charCodeAt(0) & 15))
    .replace(/[\s().\u200e\u200f\u061c\u2010-\u2015-]/g, "");
}

// Keep the calling code separate from the national number used in the reply link.
export function checkTrialPhone(value: string, country: string): PhoneResult {
  if (!isSupportedCountry(country)) return { valid: false, error: "Choose a country." };
  const dial = "+" + getCountryCallingCode(country);
  const countryName = new Intl.DisplayNames("en", { type: "region" }).of(country) || country;
  const input = cleanPhoneInput(value).replace(/^00/, "+");
  if (!/^\+?\d+$/.test(input)) {
    return { valid: false, error: "Enter a WhatsApp number using digits only." };
  }
  if (input.startsWith("+") && !input.startsWith(dial)) {
    return { valid: false, error: "The calling code does not match the selected country." };
  }

  const options = { defaultCountry: country, extract: false };
  const phone = parsePhoneNumber(input, options);
  // Shared calling codes can resolve to the parent region. Check the selected
  // region's numbering plan rather than relying on the parser's first match.
  if (phone && "+" + phone.countryCallingCode === dial) phone.country = country;
  // Do not infer a missing area code from a short local number.
  if (phone?.country === country && phone.isValid() && !phone.ext &&
      phone.nationalNumber.length <= input.length) {
    return { valid: true, national: phone.nationalNumber, dial, countryName };
  }

  const issue = validatePhoneNumberLength(input, options);
  if (issue === "TOO_LONG") {
    return { valid: false, tooLong: true, error: `This number is too long for ${countryName}.` };
  }
  if (issue === "TOO_SHORT" || issue === "INVALID_LENGTH") {
    return { valid: false, error: `Check the number of digits for ${countryName}.` };
  }
  return { valid: false, error: `Enter a valid number for ${countryName} (${dial}).` };
}
