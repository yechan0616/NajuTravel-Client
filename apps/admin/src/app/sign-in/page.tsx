import { SignInForm } from 'features/auth'

type Props = { searchParams: Promise<{ next?: string }> }

export default async function SignInPage({ searchParams }: Props) {
  const { next } = await searchParams
  return <SignInForm next={next ?? '/events'} />
}
