import { createFileRoute, redirect } from '@tanstack/react-router'


export const Route = createFileRoute('/')({
  // component: RouteComponent,
  beforeLoad: ({ context }) => {
    console.log(context);
    if (context.auth.isAuthenticated) {

      
      throw redirect({
        to: "/workmaster/task",
      });

    }

    throw redirect({
      to: '/login'
    })
  }
})

// function RouteComponent() {
//   return <div>Hello "/"!</div>
// }
