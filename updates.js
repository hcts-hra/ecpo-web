// Software updates, newest first. PUBLIC FILE:
// - list only changes that are already running on the live server
// - no details on security fixes, no server paths, file names or package names
// area: "Public site", "Editing", "Agents", "Women's magazines" or "Security"
//
// Optional highlight line under the date, with an optional link to a page of its own
// (copy topic-template.html for that page):
//   { date: "2027-01-15",
//     note: "One sentence about something special.",
//     link: "my-topic.html",
//     items: [ ["Public site", "..."] ]},
window.ECPO_UPDATES = [
  { date: "2026-12-15",
    note: "Which periodicals have full texts, and which are still in preparation.",
    link: "full-text.html",
    items: [
    ["Public site", "Uncorrected OCR full texts added for one issue each of five medical periodicals (134 items)."]
  ]},
  { date: "2026-12-14",
    note: "Where full texts come from and which periodicals have them.",
    link: "full-text.html",
    items: [
    ["Public site", "<strong>MAJOR:</strong> Full texts and translations are now shown where available; machine translations are marked as such."],
    ["Public site", "Information on citing ECPO and on licences added to the About page."]
  ]},
  { date: "2026-12-11", items: [
    ["Editing", "Unused older functions removed from the editing area."],
    ["Agents", "Corrected data export; additional export with one row per agent."]
  ]},
  { date: "2026-12-04", items: [
    ["Editing", "Simple search ignores spaces before and after the search term; checkboxes corrected."],
    ["Agents", "Name notes are handled correctly when person records are merged."]
  ]},
  { date: "2026-12-03", items: [
    ["Security", "Stronger protection of editor passwords."]
  ]},
  { date: "2026-12-02", items: [
    ["Public site", "The calendar opens at the issue you are reading."],
    ["Public site", "A volume selector appears only where a publication is organised in volumes."],
    ["Public site", "Improved print view, including the title of the periodical."],
    ["Public site", "Internal links and the date of last modification of an item corrected."],
    ["Agents", "Merging and deleting person records improved."],
    ["Security", "General security hardening."]
  ]},
  { date: "2026-12-01", items: [
    ["Editing", "Search with character variants no longer breaks off."],
    ["Women's magazines", "Search fields find words containing an apostrophe."],
    ["Security", "General security hardening."]
  ]},
  { date: "2026-11-30", items: [
    ["Public site", "Corrections to person pages and page images."],
    ["Agents", "Improved person search."],
    ["Women's magazines", "Improved person search."],
    ["Security", "General security hardening."]
  ]},
  { date: "2026-11-25", items: [
    ["Editing", "Full-text search in the editing area; the origin of translations can be recorded."],
    ["Editing", "Compatibility with the current server software (PHP 8)."],
    ["Security", "General security hardening."]
  ]},
  { date: "2026-11-23", items: [
    ["Editing", "Images and advertisements have the same full-text fields as articles: original and translation, each with its language."],
    ["Agents", "Roles can be added and deleted again; errors in search and statistics fixed."],
    ["Security", "General security hardening."]
  ]},
  { date: "2026-11-18", items: [
    ["Editing", "Editing advertisements with keywords works again."],
    ["Security", "General security hardening."]
  ]},
  { date: "2026-11-13", items: [
    ["Editing", "New articles, advertisements and images can be created again, and existing ones saved (PHP 8)."]
  ]}
];
