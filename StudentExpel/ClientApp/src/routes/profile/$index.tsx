import { createFileRoute } from '@tanstack/react-router'
import Profile from "@/components/custom/Profile.tsx";

export const Route = createFileRoute('/profile/$index')({
  component: Profile,
})
