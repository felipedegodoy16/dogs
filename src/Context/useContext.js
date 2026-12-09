import React from "react";
import { UserContext } from "./UserContext.js";

export function useContext() {
  return React.useContext(UserContext);
}
