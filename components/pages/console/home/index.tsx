import { ChatSession } from "@/components/pages/console/chat";
import { QuickActions } from "./quick-actions";
import { WelcomeHeader } from "./welcome-header";

export function HomePage() {
  return <ChatSession welcome={<WelcomeHeader />} footer={<QuickActions />} />;
}