import { createRootRoute, Link, Outlet } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'

export const Route = createRootRoute({
  component: RootComponent,
})

function RootComponent() {
  return (
    <>
      <nav className="flex gap-2 p-2">
        <Link className="[&.active]:font-bold" to="/">
          Home
        </Link>
        <Link className="[&.active]:font-bold" to="/about">
          About
        </Link>
        <Link
          className="[&.active]:font-bold"
          search={{
            q: 'post1',
          }}
          to="/posts"
        >
          Posts
        </Link>
      </nav>

      <hr />

      <div className="p-2">
        <Outlet />
      </div>

      <TanStackRouterDevtools />
    </>
  )
}
