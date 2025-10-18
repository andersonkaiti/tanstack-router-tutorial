import {
  createFileRoute,
  Link,
  useLoaderData,
  useSearch,
} from '@tanstack/react-router'

export const Route = createFileRoute('/posts/')({
  component: Posts,
  validateSearch: (search) => ({
    q: (search.q as string) || '',
  }),
  loaderDeps: ({ search: { q } }) => ({ q }),
  loader: ({ deps: { q } }) => {
    const posts = ['post1', 'post2', 'post3']

    return {
      posts: posts.filter((post) => post === q),
    }
  },
})

function Posts() {
  const { posts } = useLoaderData({ from: '/posts/' })

  const { q } = useSearch({ from: '/posts/' })

  return (
    <>
      <div>Search results for {q}:</div>

      {posts.map((post) => (
        <div key={post}>
          <Link
            params={{
              postId: post,
            }}
            to="/posts/$postId"
          >
            {post}
          </Link>
        </div>
      ))}
    </>
  )
}
