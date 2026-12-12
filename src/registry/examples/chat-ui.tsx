import OdiaChat from "@/components/blocks/chat-ui";

export default function ChatUiDemo() {
  // The block is h-dvh and designed edge-to-edge; escape the view route's centered p-8 wrapper.
  return (
    <div className="fixed inset-0">
      <OdiaChat />
    </div>
  );
}
