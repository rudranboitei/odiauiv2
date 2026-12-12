import { ChatLogo } from "@/components/ui/chat-logo";

export default function ChatLogoDemo() {
  return (
    <div className="flex items-end gap-6">
      <ChatLogo className="size-5" />
      <ChatLogo className="size-8" />
      <ChatLogo className="size-14" />
      <ChatLogo className="size-14 text-muted-foreground" />
    </div>
  );
}
