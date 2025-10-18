import { createFileRoute, useLoaderData } from '@tanstack/react-router'

// loader: functions to get the data that the component needs before actually using and rendering it

export const Route = createFileRoute('/posts/$postId')({
  component: Post,
  loader: async ({ params: { postId } }) => ({
    postId,
  }),
})

function Post() {
  const { postId } = useLoaderData({ from: '/posts/$postId' })

  return <div>Hello {postId}!</div>
}
