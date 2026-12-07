import { LEGACY_EXPORT_MAX_ROWS } from "./config.mjs";

export function assertExportSize(rowCount) {
  if (rowCount > LEGACY_EXPORT_MAX_ROWS) {
    throw new RangeError("Przekroczono limit rekordów eksportu.");
  }
}
