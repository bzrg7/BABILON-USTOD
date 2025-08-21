import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./layout/layout";
import { BeTeacher, CategoryById, CourseAdd, CourseById, HelpPage, Home, Login, PageQuiz, Profile, PurchasePage, Registration } from "./routes/routes";
import { Suspense } from "react";
import CourseLearn from "./pages/course-learn/course-learn";


const router = createBrowserRouter([  
  {  
    path: "",  
    element: <Layout />,  
    children: [  
      {  
        index: true,  
        element: (  
          <Suspense fallback={<div>Loading Home...</div>}>  
            <Home />  
          </Suspense>  
        ),  
      },  
      {  
        path: "/profile",  
        element: (  
            <Suspense fallback={<div>Loading Profile...</div>}>  
                <Profile />  
            </Suspense>  
        ),  
      },  
      {  
        path: "/course/:id",  
        element: (  
            <Suspense fallback={<div>Loading Course...</div>}>  
                <CourseById />  
            </Suspense>  
        ),  
      },  
      {  
        path: "/category/:id",  
        element: (  
            <Suspense fallback={<div>Loading Category...</div>}>  
                <CategoryById />  
            </Suspense>  
        ),  
      },  
      {  
        path: "/quiz",  
        element: (  
            <Suspense fallback={<div>Loading Quiz...</div>}>  
                <PageQuiz />  
            </Suspense>  
        ),  
      },  
      {  
        path: "/cadd",  
        element: (  
            <Suspense fallback={<div>Loading Course Add...</div>}>  
                <CourseAdd />  
            </Suspense>  
        ),  
      },
      {
        path:"/help",
        element:(
          <Suspense fallback={<div>Loading ....</div>}>
               <HelpPage/>
          </Suspense>
        )
      },  
      {  
        path: "/purchase/:id",   
        element: (  
            <Suspense fallback={<div>Loading Purchase...</div>}>  
                <PurchasePage />  
            </Suspense>  
        ),  
      },
      {
        path:"/be-teacher",
        element:(
          <Suspense  fallback={<div>Loading Page...</div>}>
            <BeTeacher/>
          </Suspense>
        )
      },
      {
        path:"/learn/:id",
        element:(
          <Suspense  fallback={<div>Loading Page...</div>}>
            <CourseLearn/>
          </Suspense>
        )
      },
    ],  
  },  
  {  
    path: "/register",  
    element: (  
        <Suspense fallback={<div>Loading Registration...</div>}>  
            <Registration />  
        </Suspense>  
    ),  
  },  
  {  
    path: "/login",  
    element: (  
        <Suspense fallback={<div>Loading Login...</div>}>  
            <Login />  
        </Suspense>  
    ),  
  },  
]);
export default function Browser() {
  return <RouterProvider router={router}></RouterProvider>;
}
