import { createFileRoute } from "@tanstack/react-router";
import { ProfilePage } from "@/components/ProfilePage";

export const Route = createFileRoute("/")({
  component: App,
});

function App() {
  return <ProfilePage />;
}