import { notFound } from "next/navigation";

/** Any unknown /preview-3/* address renders this preview's own 404. */
export default function Missing() {
  notFound();
}
