import { ChatBubble } from "@/components/product/ChatBubble";
import { TypingDots } from "@/components/product/TypingDots";
import type { ChatItem } from "./timeline";
import s from "./case-replay.module.css";

export function ChatLine({ item }: { item: ChatItem }) {
  if (item.kind === "dots") {
    return (
      <div className={s.dotsBubble}>
        <TypingDots />
      </div>
    );
  }
  if (item.kind === "divider") return <p className={s.divider}>{item.text}</p>;
  return (
    <ChatBubble speaker={item.kind} className={s.bubble}>
      {item.text}
    </ChatBubble>
  );
}
