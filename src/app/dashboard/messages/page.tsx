import { requireAuth } from "@/server/auth/session";
import { getStudentMessages } from "@/lib/student/queries";
import { formatRelative } from "@/lib/student/format";
import { PageHeader, EmptyPanel } from "@/components/student";

export default async function MessagesPage() {
  const session = await requireAuth();
  const messages = await getStudentMessages(session.user.id);

  return (
    <div className="space-y-8">
      <PageHeader
        title="Messages"
        description="Conversations with your advisor and application team."
      />

      {messages.length > 0 ? (
        <div className="divide-y divide-stone-100 overflow-hidden rounded-xl border border-stone-200/80 bg-white">
          {messages.map((msg) => {
            const isSent = msg.senderId === session.user.id;
            const contact = isSent ? msg.recipient : msg.sender;

            return (
              <div key={msg.id} className="px-5 py-4 hover:bg-stone-50/50">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="text-[13px] font-medium text-stone-900">
                        {isSent ? "You" : (contact.name ?? contact.email)}
                      </p>
                      {!msg.readAt && !isSent && (
                        <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                      )}
                    </div>
                    {msg.subject && (
                      <p className="mt-0.5 text-xs font-medium text-stone-600">
                        {msg.subject}
                      </p>
                    )}
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-stone-500">
                      {msg.body}
                    </p>
                    {msg.application && (
                      <p className="mt-1.5 text-[11px] text-stone-400">
                        Re: {msg.application.university.name}
                      </p>
                    )}
                  </div>
                  <span className="shrink-0 text-[11px] tabular-nums text-stone-400">
                    {formatRelative(msg.createdAt)}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <EmptyPanel
          title="No messages"
          description="When your advisor reaches out, conversations will appear here."
        />
      )}
    </div>
  );
}
