// Software and data updates, shown together with news.js in one feed on news.html, newest first. PUBLIC FILE:
// - list only changes that are already running on the live server
// - no details on security fixes, no server paths, file names or package names
// category: "Content", "Features", "Editing" or "Maintenance" (Maintenance = fixes and security, security only in general terms)
//
// Optional highlight line under the date, with an optional link to a page of its own
// (copy topic-template.html for that page):
//   { date: "2027-01-15",
//     note: "One sentence about something special.",
//     link: "my-topic.html",
//     items: [ ["Features", "..."] ]},
window.ECPO_UPDATES = [
  { date: "2026-12-15",
    note: "Which periodicals have full texts, and which are still in preparation.",
    link: "full-text.html",
    items: [
    ["Content", "Uncorrected OCR full texts added for one issue each of five medical periodicals (134 items)."]
  ]},
  { date: "2026-12-14",
    note: "Where full texts come from and which periodicals have them.",
    link: "full-text.html",
    items: [
    ["Content", "<strong>MAJOR:</strong> Full texts and translations are now shown where available; machine translations are marked as such."],
    ["Features", "Information on citing ECPO and on licences added to the About page."]
  ]},
  { date: "2026-12-11", items: [
    ["Editing", "Unused older functions removed from the editing area."],
    ["Editing", "Corrected data export; additional export with one row per agent."]
  ]},
  { date: "2026-12-04", items: [
    ["Editing", "Simple search ignores spaces before and after the search term; checkboxes corrected."],
    ["Editing", "Name notes are handled correctly when person records are merged."]
  ]},
  { date: "2026-12-03", items: [
    ["Maintenance", "Stronger protection of editor passwords."]
  ]},
  { date: "2026-12-02", items: [
    ["Features", "The calendar opens at the issue you are reading."],
    ["Features", "A volume selector appears only where a publication is organised in volumes."],
    ["Features", "Improved print view, including the title of the periodical."],
    ["Features", "Internal links and the date of last modification of an item corrected."],
    ["Editing", "Merging and deleting person records improved."],
    ["Maintenance", "General security hardening."]
  ]},
  { date: "2026-12-01", items: [
    ["Editing", "Search with character variants no longer breaks off."],
    ["Features", "Search fields find words containing an apostrophe."],
    ["Maintenance", "General security hardening."]
  ]},
  { date: "2026-11-30", items: [
    ["Maintenance", "Corrections to person pages and page images."],
    ["Editing", "Improved person search."],
    ["Features", "Improved person search."],
    ["Maintenance", "General security hardening."]
  ]},
  { date: "2026-11-25", items: [
    ["Editing", "Full-text search in the editing area; the origin of translations can be recorded."],
    ["Editing", "Compatibility with the current server software (PHP 8)."],
    ["Maintenance", "General security hardening."]
  ]},
  { date: "2026-11-23", items: [
    ["Editing", "Images and advertisements have the same full-text fields as articles: original and translation, each with its language."],
    ["Editing", "Roles can be added and deleted again; errors in search and statistics fixed."],
    ["Maintenance", "General security hardening."]
  ]},
  { date: "2026-11-18", items: [
    ["Editing", "Editing advertisements with keywords works again."],
    ["Maintenance", "General security hardening."]
  ]},
  { date: "2026-11-13", items: [
    ["Editing", "New articles, advertisements and images can be created again, and existing ones saved (PHP 8)."]
  ]}
];
