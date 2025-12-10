import React from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router";
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

function Profile() {
  const auth = useSelector((state) => state.auth);
  // console.log("auth", auth);
  if (auth?.user === undefined || auth?.user === null || auth?.user === "") {
    const authUser = JSON.parse(localStorage.getItem("auth"));
    // console.log("authUser", authUser);
    if (authUser?.user === undefined || authUser?.user === null || authUser?.user === "") {
      return (
        <Navigate to="/login" />
      );
    }
  }
  return (
    <div className="flex flex-col gap-4">
      <div>
        <h2 className="text-xl font-semibold mb-4">Profile</h2>
        <p>{auth?.user?.email}</p>
      </div>
      <div>
        <Card className="bg-warning text-warning-foreground">
        <CardHeader>
          <CardTitle>Profile</CardTitle>
          <CardDescription>Email: {auth?.user?.email}</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Name: {auth?.user?.username}</p>
          <p>Role: {auth?.user?.role}</p>
        </CardContent>
        <CardFooter>
          <CardAction>
            <Button>Profile Action</Button>
          </CardAction>
        </CardFooter>
      </Card>
      </div>
    </div>
    
  );
}

export default Profile;
