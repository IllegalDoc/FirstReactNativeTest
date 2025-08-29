import { Stack } from "expo-router";

export default function ProfileLayout() {
  return (
    <Stack>
      {" "}
      <Stack.Screen name="profile" options={{ title: "The Gimmick" }} />
      <Stack.Screen name="editprofile" options={{ title: "Edit " }} />
    </Stack>
  );
}
