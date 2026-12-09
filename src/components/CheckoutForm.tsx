import type { FormEvent } from "react";

import Button from "./shared/Button";
import Input from "./shared/Input";

import { formatPrice } from "../utils/price";

import type {
  CheckoutDetails,
  CheckoutErrors
} from "../types";

type CheckoutFormProps = {
  details: CheckoutDetails;
  errors: CheckoutErrors;
  touched: Partial<
    Record<keyof CheckoutDetails, boolean>
  >;
  isValid: boolean;
  total: number;
  onChange: (
    field: keyof CheckoutDetails,
    value: string
  ) => void;
  onBlur: (field: keyof CheckoutDetails) => void;
  onSubmit: () => void;
};

export default function CheckoutForm({
  details,
  errors,
  touched,
  isValid,
  total,
  onChange,
  onBlur,
  onSubmit
}: CheckoutFormProps) {
  const nameError =
    touched.fullName && errors.fullName;

  const emailError =
    (touched.email || details.email.length > 0) &&
    errors.email;

  const addressError =
    touched.address && errors.address;

  function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (isValid) {
      onSubmit();
    }
  }

  return (
    <form
      className="checkout-form"
      onSubmit={handleSubmit}
      noValidate
    >
      <div className="form-group">
        <label htmlFor="full-name">
          Full name
        </label>

        <Input
          id="full-name"
          name="fullName"
          type="text"
          placeholder="Sara Ahmed"
          autoComplete="name"
          value={details.fullName}
          onChange={event =>
            onChange("fullName", event.target.value)
          }
          onBlur={() => onBlur("fullName")}
          aria-invalid={Boolean(nameError)}
          aria-describedby={
            nameError ? "name-error" : undefined
          }
          required
        />

        {nameError && (
          <p
            id="name-error"
            className="field-error"
            role="alert"
          >
            {nameError}
          </p>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="email">
          Email
        </label>

        <Input
          id="email"
          name="email"
          type="email"
          placeholder="sara@example.com"
          autoComplete="email"
          value={details.email}
          onChange={event =>
            onChange("email", event.target.value)
          }
          onBlur={() => onBlur("email")}
          aria-invalid={Boolean(emailError)}
          aria-describedby={
            emailError ? "email-error" : undefined
          }
          required
        />

        {emailError && (
          <p
            id="email-error"
            className="field-error"
            role="alert"
          >
            {emailError}
          </p>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="address">
          Delivery address
        </label>

        <textarea
          id="address"
          name="address"
          placeholder="Street, building, city"
          autoComplete="street-address"
          value={details.address}
          onChange={event =>
            onChange("address", event.target.value)
          }
          onBlur={() => onBlur("address")}
          aria-invalid={Boolean(addressError)}
          aria-describedby={
            addressError ? "address-error" : undefined
          }
          required
        />

        {addressError && (
          <p
            id="address-error"
            className="field-error"
            role="alert"
          >
            {addressError}
          </p>
        )}
      </div>

      <Button
        type="submit"
        className="primary-button checkout-button"
        disabled={!isValid}
      >
        Place order · {formatPrice(total)}
      </Button>
    </form>
  );
}