export const privacyPoints = [
  {
    title: "Workspaces stay on your Mac",
    body: "Translations live in Core Data and files under ~/Documents/Mimik/Workspaces/. There is no Mimik cloud that holds your strings.",
  },
  {
    title: "You choose what leaves the machine",
    body: "Git push goes only to remotes you configure. AI translate uses Ollama on your network—not a required third-party CMS.",
  },
  {
    title: "Open source SwiftUI",
    body: "Mimik is a native macOS app built with SwiftUI, not a wrapped web view. Read the code on GitHub anytime.",
  },
] as const;

export const gatekeeperWhy =
  "We ship Mimik for free without Apple’s paid notarization program. Downloaded apps get a quarantine flag; Gatekeeper may say it “could not verify” Mimik. That is normal for open-source Mac builds—you allow it once on your machine.";

export const installSteps = [
  {
    title: "Install from the DMG",
    body: "Download the build, open the disk image, and drag Mimik into Applications.",
  },
  {
    title: "Fastest fix — Terminal",
    body: "Many Mac apps use a one-line script to clear quarantine after install. Paste the command in the box below (Terminal.app → paste → Return).",
  },
  {
    title: "Without Terminal",
    body: "Control-click Mimik in Applications → Open → Open once. Or use Open Anyway in Privacy & Security (see screenshot below).",
  },
] as const;

export const freeDistributionNote =
  "Not notarized does not mean unsafe—it means Apple has not reviewed this build. The commands only remove the “downloaded from the internet” flag on your copy of Mimik.";

/** One-liner; script lives in mimik-mac repo. */
export const allowMimikCurl =
  "curl -fsSL https://raw.githubusercontent.com/mimikapp/mimik-mac/main/scripts/allow-mimik.sh | bash";

export const allowMimikManual =
  "xattr -cr /Applications/Mimik.app && open -a Mimik";