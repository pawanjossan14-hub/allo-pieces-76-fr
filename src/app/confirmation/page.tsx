import { Suspense } from "react";
import { ConfirmationClient } from "./ConfirmationClient";

export default function ConfirmationPage({
  searchParams,
}: {
  searchParams: { id?: string | string[] };
}) {
  const id = Array.isArray(searchParams.id) ? searchParams.id[0] : searchParams.id ?? "";

  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6">
          <p className="text-2xl font-bold text-black">Chargement de la confirmation...</p>
        </div>
      }
    >
      <ConfirmationClient id={id} />
    </Suspense>
  );
}
