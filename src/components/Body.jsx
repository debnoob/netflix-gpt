import { createBrowserRouter,RouterProvider } from "react-router-dom";
import Login from "./Login";


const Body = () => {
    const approuter = createBrowserRouter([
        {
            path:'/',
            element: <Login/>
        },
        {
             path : '/browser',
             element : <Body/>
        },
        {
            path : '/register',
            element : <Login/>
        }
    ])
    return (
        <div>
            <RouterProvider router={approuter}/>
        
        </div>
    )
}
export default Body;