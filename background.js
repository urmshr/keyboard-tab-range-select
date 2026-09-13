const STATE_KEY = "tabRangeSelectState";
let highlighting = false;

async function clearState() {
  await chrome.storage.session.remove(STATE_KEY);
}

async function extendSelection(direction) {
  const [active] = await chrome.tabs.query({ active: true, lastFocusedWindow: true });
  if (!active) return;

  const tabs = await chrome.tabs.query({ windowId: active.windowId });
  if (tabs.length <= 1) return;

  const saved = await chrome.storage.session.get(STATE_KEY);
  let state = saved[STATE_KEY];
  if (!state || state.windowId !== active.windowId) {
    state = { windowId: active.windowId, anchor: active.index, lead: active.index };
  } else {
    state.anchor = Math.max(0, Math.min(state.anchor, tabs.length - 1));
    state.lead = Math.max(0, Math.min(state.lead, tabs.length - 1));
  }

  const next = state.lead + direction;
  if (next < 0 || next >= tabs.length) return;

  const first = Math.min(state.anchor, next);
  const last = Math.max(state.anchor, next);
  const selected = [state.anchor];
  for (let index = first; index <= last; index++) {
    if (index !== state.anchor) selected.push(index);
  }

  state.lead = next;
  highlighting = true;
  try {
    await chrome.tabs.highlight({ windowId: active.windowId, tabs: selected });
    await chrome.storage.session.set({ [STATE_KEY]: state });
  } finally {
    highlighting = false;
  }
}

chrome.commands.onCommand.addListener((command) => {
  if (command === "extend-up") extendSelection(-1);
  if (command === "extend-down") extendSelection(1);
});

chrome.tabs.onActivated.addListener(() => {
  if (!highlighting) clearState();
});

for (const event of [
  chrome.tabs.onRemoved,
  chrome.tabs.onMoved,
  chrome.tabs.onDetached,
  chrome.tabs.onAttached,
  chrome.windows.onFocusChanged
]) {
  event.addListener(clearState);
}
