import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { Form, FormField} from "@/interface/typesOf";

const initialState: Form = {
  formName: "",
  fields: [],
};

export const formSlice = createSlice({
  name: "form",
  initialState,
  reducers: {
    setFormName: (state, action: PayloadAction<string>) => {
      state.formName = action.payload;
    },

    addField: (state, action: PayloadAction<FormField>) => {
      state.fields.push(action.payload);
    },
  },
});

export const {
  setFormName,
  addField,
} = formSlice.actions;

export default formSlice.reducer;
