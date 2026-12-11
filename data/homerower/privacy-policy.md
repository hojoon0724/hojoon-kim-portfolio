# HomeRower Privacy Policy

**Effective date:** December 10, 2026

HomeRower is a Mac app that turns the keys under your fingers into modifier keys when you hold them. This policy explains what the app does with your information. In short, **HomeRower collects no data.** Nothing you type and none of your settings are sent to the developer or to anyone else.

## What you type

To work, HomeRower has to see each key you press. That's why it asks for Accessibility access in System Settings. Each key press is handled on your Mac the moment it happens: HomeRower decides whether it was a tap or a hold, then passes the key on or sends the modifier you assigned.

- HomeRower doesn't record, store or send what you type.
- Keystrokes are never written to disk and never leave your Mac.

### Key event log and Event Viewer

HomeRower has two troubleshooting tools, and both are off unless you open them:

- **Log Key Events** records which keys go down and up, with their timing and the keyboard they came from. The log stays in memory only: it's never saved, and it's gone when you clear it or quit HomeRower.
- **The Event Viewer** shows key presses as they happen, in a window on your Mac. It only places anything on your clipboard if you choose to copy it.

### System log

HomeRower writes short status messages to the macOS system log on your Mac, such as "Event tap running" or "Caps Lock restored." These help with diagnosing problems. **Keystrokes are never written to the system log.** The system log stays on your Mac unless you choose to share it, for example in a report to Apple.

## What's stored on your Mac

HomeRower saves its settings in its own preferences on your Mac:

- Your key assignments, layers and saved layouts
- Timing settings (the hold threshold and the fast-typing window)
- The names and model identifiers of keyboards you've unchecked in the Keyboards list
- Launch and tutorial preferences

HomeRower reads the names of connected keyboards from macOS so you can turn it on or off per keyboard. This information stays on your Mac.

If you remap Caps Lock, HomeRower applies that remapping through macOS, and removes it again when the app quits.

## iCloud backup (optional)

You can turn on iCloud backup of your presets in HomeRower's settings. It's off by default. When it's on, HomeRower saves the following to **your own iCloud account**, using Apple's iCloud key-value storage:

- Your saved layouts, and your Default layout if you changed it
- The name of the Mac that made the backup (as set in System Settings › General › Sharing)
- The date of the backup

The developer has no access to this data. Apple stores it under your Apple Account, as described in [Apple's Privacy Policy](https://www.apple.com/legal/privacy/). You can turn the backup off at any time, and you can delete the backup from iCloud in HomeRower's settings.

## Importing and exporting presets

When you export presets, HomeRower writes a file to the location you choose. When you import, it reads only the file you pick. HomeRower doesn't upload these files anywhere.

## What HomeRower doesn't do

- It has no analytics, advertising or tracking.
- It includes no third-party SDKs.
- It doesn't create accounts or ask for your name, email address or any other personal details.
- It doesn't connect to the internet, except through Apple's iCloud service when you turn on iCloud backup.
- It doesn't sell or share data, because it collects none.

## Children

HomeRower doesn't collect personal information from anyone, including children.

## Changes to this policy

If HomeRower's handling of information changes, this policy will be updated, and so will the effective date above. If a change affects what leaves your Mac, it will also be described in the app's release notes.

## Contact

Questions about this policy can be sent to Hojoon Kim at contact(at)hojoonkim(dot)com.
