import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './styles.css'
import AppLayout from './pages/AppLayout'
import LandingPage from './pages/LandingPage'
import StudentDashboard from './pages/StudentDashboard'
import PlacementDashboard from './pages/PlacementDashboard'
import MentorDashboard from './pages/MentorDashboard'
import RecruiterDashboard from './pages/RecruiterDashboard'

const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <LandingPage /> },
      { path: 'student', element: <StudentDashboard /> },
      { path: 'placement', element: <PlacementDashboard /> },
      { path: 'mentor', element: <MentorDashboard /> },
      { path: 'recruiter', element: <RecruiterDashboard /> },
    ],
  },
])

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
)


