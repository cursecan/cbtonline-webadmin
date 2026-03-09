import { createRouter, RouterProvider } from '@tanstack/react-router'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { routeTree } from "./routeTree.gen"
import { AuthProvider, useAuth } from './auth/AuthProvider';


const queryCient = new QueryClient()

function InnerApp() {
  const auth = useAuth();
  const router = createRouter({routeTree})

  if (auth.loading) {
    return <div className="">Loading</div>
  }



  return (
    <RouterProvider
      router={router}
      context={{ auth }}
    />
  );
}



function App() {
  
  return (
    <>
      <QueryClientProvider client={queryCient}>
        <AuthProvider>
          <InnerApp />
        </AuthProvider>
      </QueryClientProvider>
    </>
  )
}

export default App
