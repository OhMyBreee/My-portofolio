import Link from "next/link";
import { Container, buttonStyles } from "@/components/ui/primitives";

export default function NotFound() {
  return (
    <Container className="flex min-h-[70svh] flex-col items-start justify-center pt-16">
      <h1 className="text-4xl font-semibold text-white">Page not found</h1>
      <p className="mt-3 text-neutral-300">That page doesn&apos;t exist or has moved.</p>
      <Link href="/" className={`${buttonStyles.primary} mt-8`}>
        Go to the home page
      </Link>
    </Container>
  );
}
