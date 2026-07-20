import { Tabs } from "expo-router";
import { cyberPalette } from "../components/cyber-ui";

export default function RootLayout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: {
          backgroundColor: cyberPalette.bgAlt,
        },
        headerTintColor: cyberPalette.text,
        headerTitleStyle: {
          fontWeight: "700",
          letterSpacing: 0.6,
        },
        tabBarStyle: {
          backgroundColor: "rgba(6, 10, 28, 0.96)",
          borderTopColor: "rgba(110, 247, 255, 0.18)",
          height: 72,
          paddingBottom: 12,
          paddingTop: 8,
        },
        tabBarActiveTintColor: cyberPalette.cyan,
        tabBarInactiveTintColor: "#66749a",
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "700",
          letterSpacing: 0.5,
        },
        sceneStyle: {
          backgroundColor: cyberPalette.bg,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Counter",
          headerTitle: "Counter",
        }}
      />
      <Tabs.Screen
        name="atrith"
        options={{
          title: "Arith",
          headerTitle: "Arith",
        }}
      />
      <Tabs.Screen
        name="form"
        options={{
          title: "CED_Form",
          headerTitle: "CED_Form",
        }}
      />
    </Tabs>
  );
}
