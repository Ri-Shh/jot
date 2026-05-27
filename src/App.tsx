import { useRoute } from "./hooks/useRoute";
import { useTheme } from "./hooks/useTheme";
import { AuthPage } from "./pages/AuthPage";
import { HomePage } from "./pages/HomePage";
import { ProfilePage } from "./pages/ProfilePage";

export default function App() {
  const { route, navigate } = useRoute();
  const { theme, toggleTheme } = useTheme();

  if (route === "/sign-in") {
    return <AuthPage navigate={navigate} theme={theme} toggleTheme={toggleTheme} />;
  }

  if (route === "/profile") {
    return <ProfilePage navigate={navigate} theme={theme} toggleTheme={toggleTheme} />;
  }

  return <HomePage navigate={navigate} theme={theme} toggleTheme={toggleTheme} />;
}
