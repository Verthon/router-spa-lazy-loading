import type { ReactNode } from "react";
import { useQuery } from "@tanstack/react-query";
import { Navigate } from "react-router";

const fakeAuthRequest = async () => {
  await new Promise((resolve) => setTimeout(resolve, 250));

  return { isAuthenticated: true };
};

const useAuth = () => {
  return useQuery({
    queryKey: ["auth"],
    queryFn: fakeAuthRequest,
    retry: false,
    staleTime: 5 * 60 * 1000
  });
};

export const PrivateRoute = ({ children }: { children: ReactNode }) => {
  const { isLoading, isError } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-6xl font-bold text-gray-800">
            Authenticating...
          </h1>
          <p className="text-gray-600 mt-4">Please wait while we verify your credentials</p>
        </div>
      </div>
    );
  }

  if (isError) {
    return <Navigate to="/forbidden" replace />;
  }

  return <>{children}</>;
};
