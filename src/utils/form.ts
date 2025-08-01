import { isNotEmpty } from "@mantine/form";

export function utils_form_ValidateEmpty(message?: string) {
  return isNotEmpty(message ? message : "Không được để trống")
}

export function utils_form_ValidateEmail(value?: string) {
  return /^\S+@\S+$/.test(value!) ? null : "Email không đúng định dạng";
}
