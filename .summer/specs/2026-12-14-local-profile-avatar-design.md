# Local Profile Avatar — Design

**Date:** 2026-12-14  
**App:** CPJ Studios / JRTV (Expo / React Native)  
**Status:** Approved for implementation

## Goal

Let viewers set a personal profile photo on the Me tab that stays **on-device only**. No other users see it. Ready to reuse later if real accounts are added, without building accounts now.

## Decisions (locked)

| Topic | Choice |
| --- | --- |
| Approach | Copy picked image into app document storage; persist path in AsyncStorage |
| Sources | Photo library + camera + remove |
| Default | Faceless person icon (no “JR” initials) |
| Display name | Unchanged (“JRTV viewer”); editable name deferred to accounts work |
| Visibility | Me tab avatar only |
| Privacy | Never upload; never sync; never share with other app users |

## Surface & UX

1. Me hero avatar is a circle.
2. **Default:** Ionicons (or equivalent) faceless person figure on the accent circle.
3. **With photo:** Show the local image, clipped to the circle.
4. Tap avatar → action sheet:
   - Choose from library
   - Take photo
   - Remove photo (shown only when a photo is set)
   - Cancel
5. Small edit/camera cue on the avatar so it reads as tappable.
6. Hero title stays “JRTV viewer”; subtitle stays ticket balance.

## Storage & data flow

Module: `src/profile/avatar.ts` (or equivalent).

| Action | Behavior |
| --- | --- |
| Load | Read AsyncStorage path; if file missing/invalid, treat as no photo |
| Pick (library/camera) | Request permission → `expo-image-picker` (prefer square crop/allowsEditing) → copy into app document directory → save new path → delete previous copied file if any |
| Remove | Delete copied file → clear AsyncStorage key → UI falls back to icon |
| Permission denied | Short alert; suggest enabling access in system Settings; leave avatar unchanged |
| Pick cancelled / failed | Leave avatar unchanged |

Privacy guarantees for this feature:

- No network upload of the avatar
- No catalog/API fields for avatar
- Path and file live only in this app’s local storage on that device

## Dependencies & config

- Add `expo-image-picker` via `npx expo install` (SDK-compatible)
- Use `expo-file-system` (or Expo SDK equivalent) to copy/delete the avatar file if not already available through the picker result alone
- `app.json`: iOS/Android photo library and camera permission usage strings appropriate for “set your profile photo”

## Integration points

- `app/(tabs)/me.tsx`: load avatar on focus; wire tap → sheet; refresh after pick/remove
- Optional small presentational helper (e.g. `ProfileAvatar`) if it keeps Me cleaner; not required if inline stays clear

## Out of scope

- Accounts / auth / cloud sync of avatar
- Showing the avatar on other tabs, title screens, or social surfaces
- Server-side moderation or shared profiles

See `.summer/eventual-features.md` for deferred / eventual work.

## Success criteria

- User can set a photo from library or camera and see it on Me after reload
- User can remove it and see the faceless icon again
- Photo is not sent to any backend as part of this feature
- Typecheck and lint pass
