import AuthStack from "./AuthStack";
import MainTabs from "./MainTabs";

export default function RootNavigator() {
  const isLoggedIn = true;
  return isLoggedIn ? <MainTabs /> : <AuthStack />;
}
