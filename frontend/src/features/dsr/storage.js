import { createNewDraft } from "./createDraft";

/* ChatGPT note: This file belongs to DSR persistence.
   Right now it uses browser local storage so the user can test safely even before the PHP API is wired in.
*/

const STORAGE_KEY = "jsfuel-real-drafts-v1";
const CURRENT_DRAFT_KEY = "jsfuel-real-current-draft-v1";
const DRAFTS_CHANGED_EVENT = "jsfuel:drafts-changed";

function emitDraftsChanged() {
  window.dispatchEvent(new CustomEvent(DRAFTS_CHANGED_EVENT));
}

function normalizeDrafts(drafts) {
  if (!Array.isArray(drafts) || drafts.length === 0) {
    return [createNewDraft()];
  }
  return drafts;
}

export function loadDrafts() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [createNewDraft()];
    const parsed = JSON.parse(raw);
    return normalizeDrafts(parsed);
  } catch {
    return [createNewDraft()];
  }
}

export function saveDrafts(drafts) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(normalizeDrafts(drafts)));
  emitDraftsChanged();
}

export function loadCurrentDraftId() {
  return localStorage.getItem(CURRENT_DRAFT_KEY) || "";
}

export function saveCurrentDraftId(draftId) {
  localStorage.setItem(CURRENT_DRAFT_KEY, draftId);
  emitDraftsChanged();
}

export function getActiveDrafts(drafts = loadDrafts()) {
  return drafts.filter((draft) => !draft.isDeleted);
}

export function subscribeDraftChanges(callback) {
  function handleCustomEvent() {
    callback(loadDrafts());
  }

  function handleStorageEvent(event) {
    if (event.key === STORAGE_KEY || event.key === CURRENT_DRAFT_KEY) {
      callback(loadDrafts());
    }
  }

  window.addEventListener(DRAFTS_CHANGED_EVENT, handleCustomEvent);
  window.addEventListener("storage", handleStorageEvent);

  return () => {
    window.removeEventListener(DRAFTS_CHANGED_EVENT, handleCustomEvent);
    window.removeEventListener("storage", handleStorageEvent);
  };
}
