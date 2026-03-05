import { createRouter, RouterProvider } from '@tanstack/react-router'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { routeTree } from "./routeTree.gen"


const queryCient = new QueryClient()


function App() {
  const router = createRouter({routeTree})
  return (
    <>
      <QueryClientProvider client={queryCient}>
        <RouterProvider router={router} />
      </QueryClientProvider>
    </>
  )
}

export default App
