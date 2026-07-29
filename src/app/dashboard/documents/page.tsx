import Link from "next/link";
import { requireAuth } from "@/server/auth/session";
import { getStudentDocuments } from "@/lib/student/queries";
import {
  formatVerificationStatus,
  verificationStatusTone,
  formatFileSize,
  formatDate,
} from "@/lib/student/format";
import { PageHeader, StatusPill, EmptyPanel } from "@/components/student";
import { Button } from "@/components/ui/button";
import { FileText } from "lucide-react";

export default async function DocumentsPage() {
  const session = await requireAuth();
  const documents = await getStudentDocuments(session.user.id);

  return (
    <div className="space-y-8">
      <PageHeader
        title="Documents"
        description="Passports, transcripts, and other files for your applications."
        action={
          <Button size="sm" variant="outline" disabled>
            Upload (coming soon)
          </Button>
        }
      />

      {documents.length > 0 ? (
        <div className="space-y-2">
          {documents.map((doc) => (
            <div
              key={doc.id}
              className="flex items-center gap-4 rounded-xl border border-stone-200/80 bg-white px-5 py-4"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-stone-50">
                <FileText className="h-4 w-4 text-stone-500" strokeWidth={1.75} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] font-medium text-stone-900">
                  {doc.fileName}
                </p>
                <p className="mt-0.5 text-xs text-stone-500">
                  {doc.documentType.name} · {formatFileSize(doc.sizeBytes)} ·{" "}
                  {formatDate(doc.createdAt)}
                </p>
              </div>
              {doc.verification ? (
                <StatusPill tone={verificationStatusTone(doc.verification.status)}>
                  {formatVerificationStatus(doc.verification.status)}
                </StatusPill>
              ) : (
                <StatusPill tone="neutral">Pending</StatusPill>
              )}
            </div>
          ))}
        </div>
      ) : (
        <EmptyPanel
          title="No documents uploaded"
          description="Upload your passport, transcripts, and test scores to speed up applications."
          action={
            <Button asChild size="sm" variant="outline">
              <Link href="/dashboard/profile">Complete profile first</Link>
            </Button>
          }
        />
      )}
    </div>
  );
}
