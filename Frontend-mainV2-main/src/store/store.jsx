import { configureStore } from "@reduxjs/toolkit";
import profileReducer from "./reducers/profile-slice/profile-slice";
import headerReducer from "./reducers/header-slice/header-slice";
import modeReducer from "./reducers/mode-slice/mode-slice";

export const store = configureStore({
  reducer: {
    profile: profileReducer,
    header: headerReducer,
    mode:modeReducer
  },
});
