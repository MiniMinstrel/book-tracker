import { Redirect, useLocalSearchParams } from "expo-router";

export default function BookIndexScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <Redirect
      href={{ pathname: "/book/[id]/overview", params: { id: id ?? "" } }}
    />
  );
}
