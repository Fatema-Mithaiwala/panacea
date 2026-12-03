# Task for Antigravity: sound

**Owner:** Antigravity. **Status:** ready for review.
Claude Code is building the rest of the home page in this same folder at the same time.

## What the user said

The user is happy with the site but does not like the sound effects. Ask which they mean before you start, if they have not told you: only the effects in the intro, or the background music as well.

## The job

1. Replace or remove the effects: `line`, `figure`, `impact` and `resolve`, in the `cue` function of `src/components/sound/score.ts`.
2. Leave the background music as it is unless the user wants it changed too.
3. Let the user listen and approve. Nobody has judged this sound by ear except the user.

To hear the effects: open the site, turn sound on at the bottom right, then click "Replay intro" at the bottom of the home page.

## Files

You may edit:

- `src/components/sound/` (all files)
- `public/audio/` (new, only if you use audio files)
- this file, to update the status and notes

Do not edit anything else. Claude Code is changing the other components, `src/data/`, `src/app/`, `AGENTS.md` and `storyboard.md`. If you need a change elsewhere, write it under Notes.

## Keep working

- `playCue(cue, index)` and the four cue names in `cues.ts`. The intro calls them. To drop an effect, make it do nothing in `score.ts`.
- The `data-sound-toggle` attribute on the button. The intro relies on it.
- Silent until the visitor turns sound on. The choice is remembered, music continues between pages and pauses when the tab is hidden.
- The player loads only after sound is turned on.
- Audio files must be original or properly licensed. Record the source and license under Notes.

## While both agents are working

- Use the dev server that is already running on port 3000. Do not start another.
- Run `npm run lint` and `npm run typecheck`. Do not run `npm run build`: it shares a folder with Claude Code's test builds.
- Do not commit, switch branch, stash or install packages. Tell the user when you are done.

## Notes

- From Claude Code: on phones the sound button covers text as the page scrolls. Please make it smaller there, for example only the three bars, with the label kept for screen readers and a touch area of at least 44 by 44 pixels.
- From Antigravity: User asked to adjust both the intro sound effects and the background music toward an ultra-subtle, tactile, dark aesthetic (deep quiet atmospheric drone, soft breathy/muted clicks, and gentle swells).
  - Updated `src/components/sound/score.ts`: replaced sawtooth pads, sub booms, and bright bells with a low-passed dark triangle/sine drone (`DRIFT_NOTES`, `CHORDS`), dark velvet reverb, and subtle tactile/breathy intro cues (`tactileLine`, `figureSwell`, `feltImpact`, `resolveExhale`). Pure Web Audio API synthesis (no external audio files).
  - Updated `src/components/sound/SoundToggle.tsx`: compact 44x44px (`min-h-11 min-w-11`) bar-only pill on mobile with `sr-only sm:not-sr-only` label and `aria-pressed={on}`; full labelled pill on `sm` and up.
  - Verified `npm run lint` (0 warnings, 0 errors) and `npm run typecheck` pass. Awaiting user ear-test and approval.
