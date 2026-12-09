import type {
  CheckoutDetails,
  CheckoutErrors
} from "../types";

export function validateCheckout(
  details: CheckoutDetails
): CheckoutErrors {
  const errors: CheckoutErrors = {};

  if (details.fullName.trim().length < 2) {
    errors.fullName = "Enter your full name";
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(details.email.trim())) {
    errors.email = "Enter a valid email address";
  }

  if (details.address.trim().length < 5) {
    errors.address = "Enter a valid delivery address";
  }

  return errors;
}

export function isCheckoutValid(
  details: CheckoutDetails
): boolean {
  return Object.keys(validateCheckout(details)).length === 0;
}