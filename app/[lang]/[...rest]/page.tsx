import { notFound } from "next/navigation";

// Unknown URLs land here so the 404 page keeps the header and the language.
export default function Unknown() {
  notFound();
}
