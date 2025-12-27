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
        }
    ])
    return (
        <div>
            <RouterProvider router={approuter}/>
        
        </div>
    )
}
export default Body;