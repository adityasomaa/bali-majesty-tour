import { notFound } from "next/navigation";

/** Only /preview-1, /preview-2 and /preview-3 exist; the bare root is a 404. */
export default function Root() {
  notFound();
}
