import { Tabs } from "expo-router";


export default function Tabslayout() {
  return (
    <Tabs>
      <Tabs.Screen name="index" options={{ title: "Home" }}></Tabs.Screen>
    </Tabs>
  );
}
