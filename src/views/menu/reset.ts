import { saveUserSettings, userSettings } from "@/globals/userSettings";
import runAccessibility from "./runAccessibility";

export default function reset() {
    document?.querySelectorAll(".vero-selected")?.forEach(el => el?.classList?.remove("vero-selected"))

    userSettings.states = {};
    runAccessibility();

    saveUserSettings();
}