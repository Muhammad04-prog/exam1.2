import { createSlice } from "@reduxjs/toolkit";

interface IData {
  id: number;
  name: string;
  surname: string;
}

export interface todoState {
  data: IData[];
  allData: IData[];
}

const initialState: todoState = {
  data: [
    { id: 1, name: "Olim", surname: "Karimov" },
    { id: 2, name: "Zafar", surname: "Soliev" },
    { id: 3, name: "Nilufar", surname: "Umarova" },
  ],
  allData: [
    { id: 1, name: "Olim", surname: "Karimov" },
    { id: 2, name: "Zafar", surname: "Soliev" },
    { id: 3, name: "Nilufar", surname: "Umarova" },
  ],
};

export const todoSlice = createSlice({
  name: "Todo",
  initialState,
  reducers: {
    Deleteuser: (state, { payload }) => {
      state.data = state.data.filter((user) => user.id != payload);
      state.allData = state.allData.filter((user) => user.id != payload);
    },

    Adduser: (state, { payload }) => {
      state.data.push(payload);
      state.allData.push(payload);
    },

    Edituser: (state, { payload }) => {
      state.data = state.data.map((user) =>
        user.id == payload.id ? payload : user,
      );
      state.allData = state.allData.map((user) =>
        user.id == payload.id ? payload : user,
      );
    },

    Searchuser: (state, { payload }) => {
      if (!payload) {
        state.data = state.allData;
      } else {
        state.data = state.allData.filter((user) =>
          user.name.toLocaleLowerCase().includes(payload.toLocaleLowerCase()),
        );
      }
    },
  },
});

export const { Deleteuser, Adduser, Edituser, Searchuser } = todoSlice.actions;

export default todoSlice.reducer;
