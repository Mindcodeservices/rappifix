const PHONE = "50767702618";
export const PHONE_DISPLAY = "+507 6770-2618";

export const waLink = (message: string) =>
  `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;
