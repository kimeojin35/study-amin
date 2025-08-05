import { createPortal } from "react-dom";

export const useReactPortal = ({ children }) => {
  const root = document.getElementById("aside-root");
  return root && createPortal(<>{children}</>, root);
};
