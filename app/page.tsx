import BlackContentFlow from "@/components/BlackContentFlow"

// Force dynamic rendering for server components that use headers/cookies
export const dynamic = 'force-dynamic'

export default function HomePage() {
  return <BlackContentFlow />
}
