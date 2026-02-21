import * as yup from "yup";

export const Schema = () => {
  return yup
    .object({
      name: yup.string().required("First name is required"),
      surname: yup.string().required("Surname is required"),
    })
    .required();
};
