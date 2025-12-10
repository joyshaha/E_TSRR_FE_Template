import React from 'react'
// import { Button } from '@/components/ui/button'
import Dashboard from './Dashboard';
// import { useEffect } from 'react';

// import { toast } from 'react-toastify';
// import "react-toastify/dist/ReactToastify.css";
import ErrorBoundary from '@/components/ErrorBoundary';

function Home() {
  // useEffect(() => {
  //   setTimeout(() => {
  //     toast.success("Dashboard loaded successfully!");
  //   }, 5000);
  // }, []);
  return (
    <div>
      {/* <h1 className="text-3xl font-bold">
        Welcome to Management System
      </h1> */}
      {/* <Button variant="outline">Click me</Button> */}
      <ErrorBoundary>
        <Dashboard />
      </ErrorBoundary>
    </div>
  )
}

export default Home;