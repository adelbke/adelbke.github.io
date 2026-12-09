import { openSync, writeSync } from "fs";
import { dirname, join, normalize } from "path";
import { fileURLToPath } from "url";

const ORCID_ID = "0000-0001-9531-6339" as const;
async function loadZenodoPublications(orcid_id: string) {
  const params = new URLSearchParams();
  params.append("q", `creators.orcid:${orcid_id}`);
  const response = await fetch(`https://zenodo.org/api/records?${params}`, {
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      "User-Agent": "personal-site-build/1.0 (+https://github.com/Quickinline)",
    },
  });
  if (!response.ok) {
    throw new Error(
      `Response status is: ${response.status}\n${await response.text()} ${JSON.stringify(response.headers, null, 2)}`,
    );
  }
  return await response.text();
}

async function main() {
  const currentFile = fileURLToPath(import.meta.url);
  const targetPath = normalize(
    join(dirname(currentFile), "..", "content", "zenodo", "data.json"),
  );
  const data = await loadZenodoPublications(ORCID_ID);
  const dataBuffer = Buffer.from(data);
  const file = openSync(targetPath, "w+");
  writeSync(file, dataBuffer);
}
if (process.argv[1] === import.meta.filename) {
  main();
}
