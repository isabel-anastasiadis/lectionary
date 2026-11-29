
import { Theme, IReadingsList } from "../data/interfaces";
import { IToggleOption } from "../components/common/Toggle";

function getDefaultSelectedTab(readingSets: IReadingsList[]): string {
  return readingSets[0].readingSetTab;
}

function getReadingsToDisplay(readingSets: IReadingsList[], selectedTab: string, theme: Theme): IReadingsList {
  const matchingSet = readingSets.find((readingSet) => {
    return readingSet.readingSetTab === selectedTab
      && (!readingSet.timeOfDay || readingSet.timeOfDay === theme.toString())
  })

  return matchingSet ?? readingSets[0];
}

function getTabOptions(readingSets: IReadingsList[]): IToggleOption[] {
  const tabIdentifiers = readingSets
    .map((readingSet) => readingSet.readingSetTab)
    .filter((value, index, array) => array.indexOf(value) === index) // ensures unique
  
  return tabIdentifiers.map((tabIdentifier) => {
    const readingSet = readingSets
      .filter((readingSet) => readingSet.readingSetTab === tabIdentifier )[0];

    return {
      value: readingSet.readingSetTab,
      ...splitTabName(readingSet.readingSetTab, readingSet.readingSetTabName)
    }
  })
}

const TAB_ABBREVIATIONS: { [abbreviation: string]: string } = {
  "Re.": "Related",
  "Co.": "Continuous",
  "I": "Proper I",
  "II": "Proper II",
  "III": "Proper III",
  "late": "Late",
  "Holy Sat.": "Holy Saturday",
};

// "RCL (Re.)" → { title: "RCL", content: "Related" }, stacked in the segment.
// Other RCL tabs (eg. "Palms") get the "RCL" title too; "Prayers" stays on one line.
function splitTabName(tab: string, tabName: string): { title?: string, content: string } {
  const expand = (text: string) => TAB_ABBREVIATIONS[text] ?? text;
  const match = tabName.match(/^RCL \((.+)\)$/);
  if (match) {
    return { title: "RCL", content: expand(match[1]) };
  }
  if (tab.startsWith("rcl")) {
    return { title: "RCL", content: expand(tabName) };
  }
  return { content: tabName };
}

// Sentence case for the set titles. Only the generic words are lowered,
// so names like "St Andrew" keep their capitals.
// "Revised Common Lectionary · late in the day" → "Revised common lectionary · Late in the day"
function toSentenceCase(text: string): string {
  return text
    .replace(/\b(Morning|Evening) Prayers\b/g, "$1 prayers")
    .replace(/\bRevised Common Lectionary\b/g, "Revised common lectionary")
    .split(" · ")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" · ");
}

// Every reading set for the day at this time of day.
// The normal Morning/Evening Prayers always comes first, then the rest in data order (eg. RCL).
function getReadingSetsToDisplay(readingSets: IReadingsList[], theme: Theme): IReadingsList[] {
  const sets = getTabOptions(readingSets)
    .map((tab) => getReadingsToDisplay(readingSets, tab.value, theme));
  const prayers = sets.filter((set) => set.readingSetTab === "prayers");
  const others = sets.filter((set) => set.readingSetTab !== "prayers");
  return [...prayers, ...others];
}

// Title for a set of readings, shown above its readings (or under the date when it's the only set).
// "Revised Common Lectionary (Related)" → "Revised common lectionary · Related"
// "Evening Prayers (Eve of St Mark)" → "Evening prayers · Eve of St Mark"
// Related / Continuous only mean something when the day has both, so otherwise they're dropped.
function getSetHeading(subtitle: string, hasBothRclTracks: boolean): string {
  const withoutTrack = hasBothRclTracks
    ? subtitle
    : subtitle.replace(/ \((Related|Continuous)\)$/, "");
  return toSentenceCase(withoutTrack.replace(/^(.+?) \((.+)\)$/, "$1 · $2"));
}

// Whether the day offers both the Related and Continuous RCL readings
function hasBothRclTracks(readingSets: IReadingsList[]): boolean {
  const tabs = readingSets.map((set) => set.readingSetTab);
  return tabs.includes("rclTrack1") && tabs.includes("rclTrack2");
}

// Play all / Read all cover every set shown
function combineReadingSets(readingSets: IReadingsList[]): { readQS: string, audioQS: string } {
  return {
    readQS: readingSets.map((set) => set.readQS).join("%3B+"),
    audioQS: readingSets.map((set) => set.audioQS).join(","),
  };
}

export { getDefaultSelectedTab, getTabOptions, getReadingsToDisplay, getReadingSetsToDisplay, getSetHeading, hasBothRclTracks, combineReadingSets }