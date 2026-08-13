import { Sun, Moon } from "lucide-react";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { darkModeSlice } from "../store";
export function Switch() {
  const darkMode = useSelector((s) => s.darkMode.darkMode);
  const dispatch = useDispatch();
  function clicked() {
    // document.body.classList.toggle("dark");
  }
  return (
    <div
      className="flex items-center rounded-lg border bg-secondary p-2"
      onClick={() =>
        dispatch(
          darkModeSlice.actions.setMode(darkMode === "dark" ? "light" : "dark")
        )
      }
    >
      <p>{darkMode === "dark" ? <Sun /> : <Moon />}</p>
    </div>
  );
}
