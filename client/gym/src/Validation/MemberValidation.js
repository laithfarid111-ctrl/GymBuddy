import * as yup from "yup";

export const memberSchemaValidation = yup.object().shape({
  name: yup.string().trim().required("Name is required"),

  email: yup
    .string()
    .trim()
    .email("Not valid email format")
    .required("Email is required"),

  password: yup
    .string()
    .min(4, "Password must be at least 4 characters")
    .max(20, "Password must not exceed 20 characters")
    .required("Password is required"),

  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password")], "Passwords Don't Match")
    .required("Confirm password is required"),
});
