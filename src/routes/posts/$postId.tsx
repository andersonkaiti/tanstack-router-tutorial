import { createFileRoute } from '@tanstack/react-router'

// loader: functions to get the data that the component needs before actually using and rendering it

export const Route = createFileRoute('/posts/$postId')({
  component: Post,
})

function Post() {
  return <div>Hello "/posts/$postId"!</div>
}
