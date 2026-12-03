# Task for Antigravity: sound

**Owner:** Antigravity. **Status:** open.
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

