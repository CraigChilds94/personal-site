// Writes site/data/gitdates.json: the last commit date of each data file. Hugo only knows a page's
// own file's commit, so pages built from data (home, resumé) list their files under `lastmodData`
// and layouts/sitemap.xml takes the newest of these dates.
const {execFileSync} = require("child_process");
const fs = require("fs");
const path = require("path");

const dir = path.join(__dirname, "../site/data");
const dates = {};

for (const file of fs.readdirSync(dir).filter((name) => name.endsWith(".yaml"))) {
  try {
    const date = execFileSync("git", ["log", "-1", "--format=%cI", "--", path.join(dir, file)], {encoding: "utf8"}).trim();
    if (date) {
      dates[path.basename(file, ".yaml")] = date;
    }
  } catch {
    // Without git, pages fall back to their own dates
  }
}

fs.writeFileSync(path.join(dir, "gitdates.json"), `${JSON.stringify(dates, null, 2)}\n`);
