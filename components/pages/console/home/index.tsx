import { QuickActions } from "./quick-actions";
import { WelcomeHeader } from "./welcome-header";

export function HomePage() {
  return (
    <div className="space-y-6">
      <WelcomeHeader />
      <QuickActions />
    </div>
  );
}
