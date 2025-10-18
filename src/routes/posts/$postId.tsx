import { createFileRoute, useLoaderData } from '@tanstack/react-router'

const ONE_SECOND = 1000

export const Route = createFileRoute('/posts/$postId')({
  component: Post,
  loader: async ({ params: { postId } }) => {
    await new Promise((resolve) => setTimeout(resolve, ONE_SECOND))

    return {
      postId,
    }
  },
  pendingComponent: () => <p>Loading...</p>,
  errorComponent: () => <p>Error</p>,
})

function Post() {
  const { postId } = useLoaderData({ from: '/posts/$postId' })

  return <div>Hello {postId}!</div>
}
