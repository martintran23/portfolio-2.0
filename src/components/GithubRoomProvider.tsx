"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { GithubRoomData } from "@/lib/github";

const GithubRoomContext = createContext<GithubRoomData | null>(null);

export function GithubRoomProvider({
  data,
  children,
}: {
  data: GithubRoomData;
  children: ReactNode;
}) {
  return (
    <GithubRoomContext.Provider value={data}>{children}</GithubRoomContext.Provider>
  );
}

export function useGithubRoom() {
  const data = useContext(GithubRoomContext);
  if (!data) {
    throw new Error("GitHub room data is unavailable");
  }
  return data;
}
