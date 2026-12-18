import { notFound } from "next/navigation";

/** Any unknown /preview-1/... URL renders this preview's own 404. */
export default function Missing() {
  notFound();
}
