import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_protected/master/kelas/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_protected/master/kelas/"!</div>
}
