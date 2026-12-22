import { notFound } from 'next/navigation';

/**
 * Every address under a language that no other route claims.
 *
 * An address that matches no route at all never reaches the `[lang]` layout, and
 * Next answers it with its own bare page. Claiming it here puts it inside that
 * layout, where `not-found` knows the visitor's language.
 */
export default function UnknownPage() {
  notFound();
}
