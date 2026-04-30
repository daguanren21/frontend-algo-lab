import { sourceRecords } from "@frontend-algo-lab/content";
import type { SourceRecord } from "@frontend-algo-lab/content";

export function validateSourceRecords(records: SourceRecord[] = sourceRecords): string[] {
  const errors: string[] = [];

  for (const record of records) {
    if (record.status === "stable" && (!record.tag || !record.commit)) {
      errors.push(`${record.id} is stable but missing a verified tag or commit`);
    }

    if (record.status === "final-eol" && (!record.tag || !record.commit)) {
      errors.push(`${record.id} is final-eol but missing an immutable tag or commit`);
    }

    if (record.status === "npm-latest-tag-missing") {
      errors.push(`${record.id} is based on npm latest ${record.packageVersion} but has no verified source tag`);
    }
  }

  return errors;
}

export function findSourcesNeedingReview(records: SourceRecord[] = sourceRecords): SourceRecord[] {
  return records.filter((record) => record.status === "needs-review" || record.status === "npm-latest-tag-missing");
}
