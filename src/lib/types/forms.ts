export type PostFormValues = {
  title?: string;
  content?: string;
  takedownPriceUsd?: string;
  telegramHandle?: string;
};

export type PostFormState = {
  error?: string;
  values?: PostFormValues;
};

