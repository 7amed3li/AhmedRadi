import NotFound, { metadata } from "../not-found";

export { metadata };

/* A mistyped or retired service URL gets the same rich 404 as the
   root: title, home and services links, WhatsApp and call. Without
   this boundary Next served an empty error shell for nested paths. */
export default function ServicesNotFound() {
  return <NotFound />;
}
