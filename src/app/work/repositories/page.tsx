"use client";

import { useGithubRoom } from "@/components/GithubRoomProvider";
import { WorkRoom } from "@/components/WorkRoom";

export default function WorkRepositoriesPage() {
  const github = useGithubRoom();
  return <WorkRoom tab="repositories" {...github} />;
}
