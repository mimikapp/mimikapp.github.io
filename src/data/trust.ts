export const privacyPoints = [
  {
    title: "Workspaces stay on your Mac",
    body: "Translations live in Core Data and files under ~/Documents/Replcat/Workspaces/. There is no Replcat cloud that holds your strings.",
  },
  {
    title: "You choose what leaves the machine",
    body: "Git push goes only to remotes you configure. Translation AI uses Ollama on your LAN or providers you enable—API keys live in Keychain, not on our servers.",
  },
  {
    title: "Open source SwiftUI",
    body: "Replcat is a native macOS app built with SwiftUI, not a wrapped web view. Read the code on GitHub anytime.",
  },
] as const;

export const gatekeeperWhy =
  "We ship Replcat for free without Apple’s paid notarization program. Downloaded apps get a quarantine flag; Gatekeeper may say it “could not verify” Replcat. That is normal for open-source Mac builds—you allow it once on your machine.";

export const installSteps = [
  {
    title: "Install from the DMG",
    body: "Download the build, open the disk image, and drag Replcat into Applications.",
  },
  {
    title: "Fastest fix — Terminal",
    body: "Many Mac apps use a one-line script to clear quarantine after install. Paste the command in the box below (Terminal.app → paste → Return).",
  },
  {
    title: "Without Terminal",
    body: "Control-click Replcat in Applications → Open → Open once. Or use Open Anyway in Privacy & Security (see screenshot below).",
  },
] as const;

export const freeDistributionNote =
  "Not notarized does not mean unsafe—it means Apple has not reviewed this build. The commands only remove the “downloaded from the internet” flag on your copy of Replcat.";

/** One-liner; script lives in replcat-mac repo. */
export const allowReplcatCurl =
  "curl -fsSL https://raw.githubusercontent.com/replcatapp/replcat-mac/main/scripts/allow-replcat.sh | bash";

export const allowReplcatManual =
  "xattr -cr /Applications/Replcat.app && open -a /Applications/Replcat.app";