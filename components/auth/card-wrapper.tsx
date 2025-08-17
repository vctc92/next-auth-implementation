"use client";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Social } from "./social";
import { useRouter } from "next/navigation";

interface CardWrapperProps {
  children: React.ReactNode;
  showSocial: boolean;
}

export const CardWrapper = ({ children, showSocial }: CardWrapperProps) => {
  const router = useRouter();
  const handleRegister = () => {
    router.push("/auth/register");
  };
  return (
    <Card className="min-w-96 max-w-96 shadow-md text-center">
      <CardHeader>Next Auth </CardHeader>
      <CardContent>{children}</CardContent>
      {showSocial && (
        <CardFooter>
          <Social />
        </CardFooter>
      )}
      <CardFooter>
        <span className="cursor-pointer" onClick={handleRegister}>
          Don&apos;t have an account?
        </span>
      </CardFooter>
    </Card>
  );
};
