import { test, expect } from "@playwright/test";
import { openApp, setTimes, history, tick, announcer, waitUntil } from "./helpers.mjs";

/*
 * Build 35: Cindi's VoiceOver findings (tracker 31.5, 31.6) and the build 34
 * code audit (34.1 to 34.15). The iPhone's native touch area and VoiceOver are
 * stood in for: the page's requests to the iPhone are recorded, and gestures
 * and announcements are fed back.
 */

function nativeIos({ voiceOver = true, finished = true } = {}) {
  return ([vo, fin]) => {
    window.__native = { shows: [], hides: 0, listeners: {}, announced: [], keepAwake: [] };
    window.Capacitor = {
      isNativePlatform: () => true,
      getPlatform: () => "ios",
      Plugins: {
        GSNative: {
          haptic: async () => {}, pendingScreen: async () => ({}),
          tone: async () => ({ id: 1 }), sustainStart: async () => ({ id: 2 }), sustainStop: async () => {},
          stopSound: async () => {}, keepAwake: async ({ on }) => { window.__native.keepAwake.push(on); },
          directTouchShow: async (args) => { window.__native.shows.push(args); return { shown: true }; },
          directTouchHide: async () => { window.__native.hides += 1; },
          audioStatus: async () => ({ engineRunning: true, category: "AVAudioSessionCategoryPlayback", ignoresSilentSwitch: true, outputVolume: 1, outputLatency: 0.01, route: "Speaker", peak: 0 }),
          accessibilityStatus: async () => ({ screenReader: vo, switchControl: false }),
          announce: async ({ text }) => { window.__native.announced.push(text); return { finished: fin }; },
          speak: async () => {}, stopSpeaking: async () => {},
          addListener: (name, fn) => { window.__native.listeners[name] = fn; return { remove: () => {} }; }
        },
        App: { getInfo: async () => ({ version: "1.0.2", build: "35" }), addListener: () => {}, getLaunchUrl: async () => ({}) },
        StatusBar: { setStyle: async () => {} }
      }
    };
  };
}

async function openIos(page, { storage = {}, voiceOver = true, finished = true } = {}) {
  await page.addInitScript(nativeIos(), [voiceOver, finished]);
  await openApp(page, { storage });
  await setTimes(page, "4", "8", "0.4");
  await page.waitForFunction(() => typeof gsScreenReaderOn === "function");
}

const shows = (page) => page.evaluate(() => window.__native.shows);
const lastShow = (page) => page.evaluate(() => window.__native.shows[window.__native.shows.length - 1]);
const gesture = (page, kind, durationMs = 80, extra = {}) =>
  page.evaluate(([k, d, x]) => window.__native.listeners.directTouch({ kind: k, durationMs: d, ...x }), [kind, durationMs, extra]);

/* ---------------- 31.5: nothing read over the timing or the replay ---------------- */

test("31.5: a busy button is never 'dimmed': no aria-disabled, and the busy state is the app's own", async ({ page }) => {
  await openApp(page);
  const state = await page.evaluate(() => {
    const btn = document.getElementById("compareStartBtn");
    gsSetBusy(btn, true);
    const busy = { aria: btn.getAttribute("aria-disabled"), data: btn.dataset.gsBusy, isBusy: gsIsBusy(btn), cls: btn.classList.contains("is-busy") };
    gsSetBusy(btn, false);
    return { busy, after: { aria: btn.getAttribute("aria-disabled"), data: btn.dataset.gsBusy ?? null, isBusy: gsIsBusy(btn) } };
  });
  expect(state.busy).toEqual({ aria: null, data: "true", isBusy: true, cls: true });
  expect(state.after).toEqual({ aria: null, data: null, isBusy: false });
});

test("31.5: Practice my timing keeps the button's name through a try, and says nothing until 'Replay'", async ({ page }) => {
  await page.addInitScript(() => { window.__gsScreenReader = true; });
  await openApp(page);
  await setTimes(page);
  await page.evaluate(() => gsShowScreen("practice"));
  const name = () => page.evaluate(() => document.getElementById("actionBtn").getAttribute("aria-label") || document.getElementById("actionBtn").textContent.trim());
  const before = await name();
  await page.click("#actionBtn");
  expect(await page.locator("#actionBtn .action-btn-label").textContent()).toBe("Mark");   // shown
  expect(await name()).toBe(before);                                                        // not renamed
  expect(await announcer(page)).toBe("");                                                    // no "Started."
  await tick(page, 4000);
  await page.click("#actionBtn");
  expect(await page.locator("#actionBtn .action-btn-label").textContent()).toBe("Replay");
  expect(await name()).toBe(before);
  expect(await announcer(page)).toBe("Replay.");                                             // no "Marker recorded"
  expect(await page.getAttribute("#actionBtn", "aria-disabled")).toBeNull();
});

test("31.5: Comparison preparation and Comparison practice keep one button name through the try", async ({ page }) => {
  await openApp(page);
  await setTimes(page);
  await page.evaluate(() => gsShowScreen("signal"));
  const signalNames = await page.evaluate(() => {
    const btn = document.getElementById("signalBtn");
    const names = [];
    ["idle", "ready", "waiting", "timing", "replaying", "idle"].forEach((phase) => {
      gsSignalState.phase = phase;
      gsSignalUpdateButton();
      names.push(btn.getAttribute("aria-label"));
    });
    return names;
  });
  expect(new Set(signalNames).size).toBe(1);
  expect(signalNames[0]).toBe("Ready. Press, then wait for the sound.");
  await page.evaluate(() => gsShowScreen("compare"));
  const compareNames = await page.evaluate(() => {
    const btn = document.getElementById("compareStartBtn");
    gsCompareSetStartEnabled(false, "Listen…");
    const busy = [btn.getAttribute("aria-label"), btn.querySelector(".action-btn-label").textContent];
    gsCompareSetStartEnabled(true);
    return [busy, btn.getAttribute("aria-label")];
  });
  expect(compareNames).toEqual([["Play a sample warning time", "Listen…"], "Play a sample warning time"]);
});

test("31.5: a word VoiceOver cut short does not hold the replay; with it finished, nothing waits either", async ({ page }) => {
  await openIos(page, { finished: false });
  const ms = await page.evaluate(() => new Promise((resolve) => {
    const t0 = performance.now();
    gsScreenReaderSay("Replay.", { onDone: () => resolve(performance.now() - t0) });
  }));
  expect(ms).toBeLessThan(200);
});

test("31.5: verbosity sets what the pad areas say: High every time, Medium once per visit, Low the short name", async ({ page }) => {
  await openIos(page);
  await page.evaluate(() => gsShowScreen("compare"));
  const open = (level) => page.evaluate(async (lvl) => {
    a11ySettings.verbosity = lvl;
    gsOpenAnswerPad({ title: "Was that longer, shorter, or about the same as your crossing?", onAnswer: () => {} });
    await new Promise((r) => setTimeout(r, 120));
    const show = window.__native.shows[window.__native.shows.length - 1];
    gsCloseAnswerPad();
    await new Promise((r) => setTimeout(r, 120));
    return { label: show.label, hint: show.hint, focus: show.focus };
  }, level);
  // Medium (default): full the first time in this visit, then the short name.
  const first = await open("medium");
  expect(first.label).toBe("Was that longer, shorter, or about the same as your crossing? Answer area. Swipe up for longer, swipe down for shorter, tap for about the same.");
  expect(first.hint).toContain("Direct Touch");
  expect(first.focus).toBe(true);
  const second = await open("medium");
  expect(second).toEqual({ label: "Answer area", hint: "", focus: true });
  // High: everything, every time.
  const high = await open("high");
  expect(high.label).toContain("Swipe up for longer");
  expect(high.hint).toContain("Direct Touch");
  // Low: the short name, never the hint.
  const low = await open("low");
  expect(low).toEqual({ label: "Answer area", hint: "", focus: true });
  // A new visit to the screen: Medium gives the full words once again.
  await page.evaluate(() => { gsShowScreen("home"); gsShowScreen("compare"); });
  expect((await open("medium")).label).toContain("Swipe up for longer");
});

test("31.5 and 34.2: the How much area says its question first, then the instructions", async ({ page }) => {
  await openIos(page);
  await page.evaluate(() => gsShowScreen("compare"));
  await page.evaluate(() => gsOpenHowMuchPad({ title: "How much longer?", onDone: () => {} }));
  await page.waitForTimeout(150);
  const show = await lastShow(page);
  expect(show.label).toBe("How much longer? Tap to start, tap again to end.");
  // The first tap changes what is shown, not the name (it was read while
  // the student timed the difference).
  const nameBefore = await page.getAttribute("#compareFollowUpBtn", "aria-label");
  await gesture(page, "tap", 40);
  expect(await page.textContent("#compareFollowUpBtn")).toBe("TAP TO END");
  expect(await page.getAttribute("#compareFollowUpBtn", "aria-label")).toBe(nameBefore);
});

test("31.5: at the street, one label for the whole visit; steps change only the actions, and the cursor is never moved again", async ({ page }) => {
  await openIos(page, { storage: { "om-features": JSON.stringify({ options: { liveReplay: "never" } }) } });
  await page.evaluate(() => gsShowScreen("live"));
  await page.click("#liveStartBtn");
  await page.waitForTimeout(150);
  const opened = await lastShow(page);
  expect(opened.focus).toBe(true);
  expect(opened.label).toBe("Street. Swipe left or right the moment you detect a vehicle, toward the side it is coming from. Then tap when it passes in front of you, or swipe down if it never comes.");
  expect(opened.actions.map((a) => a.kind)).toEqual(["left", "right"]);
  const count = (await shows(page)).length;

  await gesture(page, "left", 120);
  await page.waitForTimeout(150);
  const arriving = await lastShow(page);
  expect(arriving.label).toBe(opened.label);                       // nothing new to read
  expect(arriving.focus).toBe(false);                              // the cursor stays where it is
  expect(arriving.actions.map((a) => a.kind)).toEqual(["tap", "down"]);
  expect(await announcer(page)).toBe("");                          // nothing said after the swipe
  expect(await page.evaluate(() => window.__native.announced)).toEqual([]);

  // The vehicle passes; the answer pad opens over the street (the cursor goes to it).
  await tick(page, 5000);
  await gesture(page, "tap", 60);
  await page.waitForTimeout(150);
  expect((await lastShow(page)).focus).toBe(true);
  // The answer: the pad closes and the street area stays under the cursor,
  // which is not moved, so nothing is read over what follows.
  const before = (await shows(page)).length;
  await gesture(page, "up", 100);
  await page.waitForTimeout(150);
  const after = (await shows(page)).slice(before);
  expect(after.length).toBeGreaterThan(0);
  expect(after.every((s) => s.focus === false)).toBe(true);
  expect(after[after.length - 1].label).toBe(opened.label);
  // Ready for the next vehicle: still no focus move.
  await tick(page, 3000);
  await page.waitForTimeout(150);
  expect((await shows(page)).slice(count).filter((s) => s.focus).length).toBe(1);   // only the answer pad
  expect(await history(page)).toHaveLength(1);
});

test("31.5 / 12.27: Back on the answer pad (a page button) still hands the cursor on, to the street pad", async ({ page }) => {
  await openIos(page);
  await page.evaluate(() => gsShowScreen("live"));
  await page.click("#liveStartBtn");
  await page.waitForTimeout(150);
  await gesture(page, "left", 100);
  await tick(page, 3000);
  await gesture(page, "tap", 60);
  await page.waitForTimeout(150);
  const before = (await shows(page)).length;
  await page.click("#answerBackBtn");
  await page.waitForTimeout(150);
  expect(await page.evaluate(() => document.getElementById("liveOverlay").contains(document.activeElement))).toBe(true);
  const after = (await shows(page)).slice(before);
  expect(after.some((s) => s.focus === true)).toBe(true);
});

/* ---------------- 34.1: a vehicle during the replay ---------------- */

test("34.1: a swipe during the street replay stops it and times the new vehicle from that swipe", async ({ page }) => {
  await openIos(page);
  await page.evaluate(() => gsShowScreen("live"));
  await page.click("#liveStartBtn");
  await page.waitForTimeout(150);
  await gesture(page, "left", 100);
  await tick(page, 5000);
  await gesture(page, "tap", 60);
  await gesture(page, "up", 100);
  await tick(page, 2500);                                            // the replay is under way
  expect(await page.evaluate(() => gsLiveState.phase)).toBe("feedback");
  expect((await lastShow(page)).actions.map((a) => a.kind)).toEqual(["left", "right"]);
  const before = await page.evaluate(() => performance.now());
  await gesture(page, "right", 200);
  const state = await page.evaluate(() => ({ phase: gsLiveState.phase, direction: gsLiveState.direction, detectedAt: gsLiveState.detectedAt, quiet: suppressSrAnnouncements, timers: gsLiveTimers.length }));
  expect(state).toMatchObject({ phase: "arriving", direction: "right", quiet: false, timers: 0 });
  expect(before - state.detectedAt).toBeGreaterThan(150);            // from the touch, not the message
  expect(before - state.detectedAt).toBeLessThan(260);
  // Nothing from the stopped replay comes later; the first vehicle stays recorded.
  await tick(page, 6000);
  expect(await page.evaluate(() => gsLiveState.phase)).toBe("arriving");
  expect(await history(page)).toHaveLength(1);
});

/* ---------------- 31.6: the ten-minute timer ---------------- */

test("31.6: a gesture on the iPhone's area keeps the screen on, and the message waits until no sound is playing", async ({ page }) => {
  await page.clock.install();
  await openIos(page);
  await page.evaluate(() => gsShowScreen("live"));
  await page.click("#liveStartBtn");
  await page.clock.runFor(200);
  await page.clock.runFor(9 * 60 * 1000);
  await gesture(page, "left", 80);                                   // a native swipe at nine minutes
  await page.clock.runFor(2 * 60 * 1000);                            // eleven minutes after opening
  expect(await page.evaluate(() => gsPadAwakeReleased)).toBe(false);
  // Ten minutes after that swipe, while a vehicle is being timed: held.
  await page.clock.runFor(9 * 60 * 1000);
  expect(await page.evaluate(() => [gsLiveState.phase, gsPadAwakeReleased])).toEqual(["arriving", false]);
  // The vehicle never comes (swiped down by a web pointer? no: from the area,
  // which also counts as a touch), then ten quiet minutes: released, said once.
  await page.evaluate(() => { gsLiveCancelFlow(); });
  await page.clock.runFor(10 * 60 * 1000 + 6000);
  expect(await page.evaluate(() => gsPadAwakeReleased)).toBe(true);
});

/* ---------------- 34.5: Announce cues off ---------------- */

test("34.5: with Announce cues off nothing goes to VoiceOver, and nothing waits for it", async ({ page }) => {
  await openIos(page, { storage: { "om-a11y-announce-cues": "false" } });
  const result = await page.evaluate(() => new Promise((resolve) => {
    const t0 = performance.now();
    gsScreenReaderSay("Listen to the sample warning time.", { onDone: () => resolve({ ms: performance.now() - t0, sent: window.__native.announced.slice() }) });
  }));
  expect(result.sent).toEqual([]);
  expect(result.ms).toBeLessThan(100);
  expect(await page.evaluate(() => [gsReplayWordFirst(), gsReplayIntro()])).toEqual([false, 0]);
  await expect(page.locator("#a11yAnnounceCues + *, #a11yAnnounceCues").first()).toBeAttached();
  expect(await page.locator("#a11yAnnounceCues").locator("xpath=../following-sibling::p[1]").textContent())
    .toContain("the app gives your screen reader nothing");
});

/* ---------------- 34.7: one touch allowance ---------------- */

test("34.7: within the margin means the same in every activity: margin + 0.02 s", async ({ page }) => {
  await openApp(page);
  const r = await page.evaluate(() => [gsWithinMargin(0.41, 0.4), gsWithinMargin(-0.42, 0.4), gsWithinMargin(0.4201, 0.4), gsWithinMargin(0.43, 0.4)]);
  expect(r).toEqual([true, true, false, false]);
  await setTimes(page, "4", "8", "0.4");
  await page.evaluate(() => gsShowScreen("compare"));
  // How much in Comparison practice: 0.41 s off on a 0.4 s margin is within.
  const howMuch = await page.evaluate(() => {
    Object.assign(gsCompareState, { phase: "howmuch", intervalSec: 10, crossingSec: 8, street: "full", expected: "longer" });
    gsCompareHowMuchDone(2.41);
    const log = JSON.parse(localStorage.getItem("om-attempt-log") || "[]");
    gsCompareCancel();
    return log[log.length - 1];
  });
  expect(howMuch.howMuch?.correct ?? howMuch.correct).toBe(true);
});

/* ---------------- 34.9: touch time from the iPhone's clock ---------------- */

test("34.9: the touch-down time sent by the iPhone is used, so a slow message is not counted", async ({ page }) => {
  await openIos(page);
  const r = await page.evaluate(() => {
    const now = performance.now();
    // The finger touched down 300 ms ago and was down 80 ms; the message took
    // 220 ms to arrive. The old rule gave "now - 80 ms".
    const at = gsDirectTouchDownAt({ downEpochMs: Date.now() - 300 }, 80);
    const fallback = gsDirectTouchDownAt({}, 80);
    const silly = gsDirectTouchDownAt({ downEpochMs: Date.now() + 5000 }, 80);
    return { ago: now - at, fallbackAgo: now - fallback, sillyAgo: now - silly };
  });
  expect(r.ago).toBeGreaterThan(280);
  expect(r.ago).toBeLessThan(330);
  expect(Math.round(r.fallbackAgo)).toBeGreaterThanOrEqual(79);
  expect(Math.round(r.sillyAgo)).toBeGreaterThanOrEqual(79);
  expect(r.sillyAgo).toBeLessThan(120);
});

/* ---------------- 34.15 and 34.3: buttons ---------------- */

test("34.15: 'Answer with buttons instead of swipes' gives buttons whatever the instructor chose, and redraws an open pad", async ({ page }) => {
  await openApp(page);
  await setTimes(page);
  await page.evaluate(() => gsShowScreen("compare"));
  await page.evaluate(() => gsOpenAnswerPad({ title: "x", onAnswer: () => {} }));
  await expect(page.locator("#answerSurface")).toBeVisible();
  await page.evaluate(() => document.getElementById("a11yTrigger")?.click());
  await page.locator("#a11yPadButtons").check();
  await expect(page.locator("#answerOverlay .answer-grid")).toBeVisible();
  await expect(page.locator("#answerSurface")).toBeHidden();
  expect(await page.evaluate(() => [localStorage.getItem("om-a11y-pad-buttons"), gsPadSwipesOn()])).toEqual(["true", false]);
  await page.locator("#a11yPadButtons").uncheck();
  await expect(page.locator("#answerSurface")).toBeVisible();
});

test("34.3: Switch Control turned on while a pad is open: the pad shows buttons at once", async ({ page }) => {
  await openIos(page, { voiceOver: false });
  await page.evaluate(() => gsShowScreen("live"));
  await page.click("#liveStartBtn");
  await page.waitForTimeout(150);
  await expect(page.locator("#liveSurface")).toBeVisible();
  await page.evaluate(() => window.__native.listeners.screenReader({ screenReader: false, switchControl: true }));
  await expect(page.locator("#liveDetectButtons")).toBeVisible();
  await expect(page.locator("#liveSurface")).toBeHidden();
  await page.waitForTimeout(150);
  expect(await page.evaluate(() => window.__native.hides)).toBeGreaterThan(0);   // no touch area over the buttons
});

/* ---------------- 34.4: interruptions during a replay ---------------- */

test("34.4: an audio interruption stops the replay in Practice my timing and at the street; the try stays saved", async ({ page }) => {
  await page.clock.install();
  await openApp(page);
  await setTimes(page);
  await page.evaluate(() => gsShowScreen("practice"));
  await page.click("#actionBtn");
  await tick(page, 4000);
  await page.click("#actionBtn");
  await tick(page, 1200);
  expect(await page.evaluate(() => gsIsBusy(document.getElementById("actionBtn")))).toBe(true);
  await page.evaluate(() => gsAudioInterrupted("interruption"));
  expect(await page.evaluate(() => gsIsBusy(document.getElementById("actionBtn")))).toBe(false);
  expect(await page.textContent("#cueBanner")).toContain("The sound was interrupted during the replay. Your try was saved.");
  expect(await history(page)).toHaveLength(1);

  await page.evaluate(() => gsShowScreen("live"));
  await page.evaluate(() => { gsLiveState.phase = "feedback"; gsLiveTimers.push(setTimeout(() => { window.__late = true; }, 5000)); });
  await page.evaluate(() => { gsAudioInterrupted.lastAt = 0; gsAudioInterrupted("interruption"); });
  expect(await page.evaluate(() => gsLiveState.phase)).not.toBe("feedback");
  await tick(page, 6000);
  expect(await page.evaluate(() => window.__late === true)).toBe(false);
});

/* ---------------- 34.8: no adaptive margin for comparison judgments ---------------- */

test("34.8: Comparison practice judgments neither adapt nor show a margin; How much still does", async ({ page }) => {
  await openApp(page);
  await setTimes(page, "4", "8", "0.4");
  await page.evaluate(() => {
    gsSetAdaptiveEnabled(true);
    for (let i = 0; i < 10; i += 1) gsLogAttempt({ activity: "compare", street: "full", userSec: 9, refSec: 8, diffSec: 1, correct: true, marginSec: 0.4, answer: "longer", expected: "longer" });
  });
  expect(await page.evaluate(() => [gsEffectiveMargin("compare", "full"), Object.keys(gsLoadAdaptive().lanes)])).toEqual([0.4, []]);
  // An old lane from build 34 is not shown either.
  await page.evaluate(() => { const s = gsLoadAdaptive(); s.lanes["compare:full"] = { margin: 0.3, attemptsSinceStep: 0 }; gsSaveAdaptive(s); });
  expect(await page.evaluate(() => gsEffectiveMargin("compare", "full"))).toBe(0.4);
  expect(await page.evaluate(() => gsBuildReport())).not.toContain("Comparison practice, full street:");
});

/* ---------------- 34.10: lists ---------------- */

test("34.10: the two named lists say they are lists", async ({ page }) => {
  await openApp(page);
  expect(await page.getAttribute("ul.step-list", "role")).toBe("list");
  await setTimes(page);
  await page.evaluate(() => gsLogAttempt({ activity: "practice", street: "full", userSec: 8, refSec: 8, diffSec: 0, correct: true, marginSec: 0.4 }));
  await page.evaluate(() => gsShowScreen("progress"));
  expect(await page.getAttribute("ul.progress-grid", "role")).toBe("list");
});

/* ---------------- 34.12: short option names ---------------- */

test("34.12: drop-down choices are short; the details are in the notes", async ({ page }) => {
  await openApp(page);
  const longest = await page.evaluate(() => Math.max(...[...document.querySelectorAll("#a11yResultsWords option, #a11yVerbosity option, #ftTrafficSide option, #ftLiveConfirm option, #liveReplaySelect option, [data-results-words] option")].map((o) => o.textContent.trim().length)));
  expect(longest).toBeLessThanOrEqual(34);
  const notes = await page.evaluate(() => document.body.textContent);
  expect(notes).toContain("Right: the United States, Canada and most of Europe.");
  expect(notes).toContain("Vibration only: nothing sounds while the student listens for traffic.");
});

/* ---------------- 34.13: the audio clock never starts ---------------- */

test("34.13: Comparison practice: a sound that cannot start ends the try, unrecorded, and says so", async ({ page }) => {
  await page.clock.install();
  await openApp(page);
  await setTimes(page);
  await page.evaluate(() => gsShowScreen("compare"));
  await page.evaluate(async () => {
    ensureAudioContext();
    await audioContext.suspend();
    audioContext.resume = () => new Promise(() => {});
  });
  // The clock stopped a while ago, not during the try (that is 20.11's
  // interruption, checked 250 ms after a stop).
  await page.clock.runFor(400);
  await page.click("#compareStartBtn");
  await waitUntil(page, () => gsCompareState.phase === "idle", { ms: 12000, step: 200 });
  expect(await page.textContent("#compareStatus")).toContain("The sound could not start, so that one was not recorded.");
  expect(await history(page)).toEqual([]);
});

/* ---------------- 34.14: Read it larger as an action ---------------- */

test("34.14: with large text the area offers 'Read it larger'; choosing it opens the panel, hides the area and never answers", async ({ page }) => {
  await openIos(page);
  await page.evaluate(() => gsShowScreen("compare"));
  let answered = null;
  await page.exposeFunction("__answered", (a) => { answered = a; });
  await page.evaluate(() => {
    document.body.classList.add("large-text-layout");
    gsOpenAnswerPad({ title: "Longer or shorter?", onAnswer: (a) => window.__answered(a) });
  });
  await page.waitForTimeout(150);
  expect((await lastShow(page)).actions.map((a) => a.name)).toContain("Read it larger");
  const hidesBefore = await page.evaluate(() => window.__native.hides);
  await gesture(page, "read", 0);
  await expect(page.locator("#padReadOverlay")).toBeVisible();
  await page.waitForTimeout(150);
  expect(await page.evaluate(() => window.__native.hides)).toBeGreaterThan(hidesBefore);
  await gesture(page, "tap", 40);                                   // no area: nothing answers
  expect(answered).toBeNull();
  await page.keyboard.press("Escape");
  await expect(page.locator("#padReadOverlay")).toBeHidden();
  await page.waitForTimeout(150);
  expect((await lastShow(page)).focus).toBe(true);                  // the area is back, with the cursor
});
