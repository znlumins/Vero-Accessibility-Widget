import { getStorageData, saveStorageData } from "@/storage";

export const userSettings: {
  lang: string | undefined;
  position: { left: number; top: number } | undefined;
  states: Record<string, unknown>;
} = {
  lang: undefined,
  position: undefined,
  states: {}
};

export const STORAGE_KEY = "vero-user-settings";

export function setUserStateSettings(state) {
    userSettings.states = {
        ...userSettings.states,
        ...state
    }

    saveUserSettings();
}

export function saveUserSettings() {
    saveStorageData(STORAGE_KEY, userSettings);
}

export function getSavedUserSettings() {
    return getStorageData(STORAGE_KEY);
}