"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

/* Form link that keeps the visitor's context: on a service page it
   preselects that service in the inquiry form, everywhere else it
   opens the general form. The form itself validates the slug. */
export default function ContactFormLink({
  className,
  onClick,
  children,
}: {
  className?: string;
  onClick?: () => void;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const match = pathname?.match(/^\/services\/([^/]+)$/);
  const href = match ? `/?service=${match[1]}#contact-form` : "/#contact-form";
  return (
    <Link prefetch={false} href={href} onClick={onClick} className={className}>
      {children}
    </Link>
  );
}
