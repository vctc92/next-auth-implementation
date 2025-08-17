import React from "react";
import { FaGithub } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { Button } from "../ui/button";

export const Social = () => {
  return (
    <div className="flex items-center w-full  gap-x-7">
      <Button className="flex-1" variant={"outline"}>
        <FcGoogle className="h-5 w-5" />
      </Button>
      <Button className="flex-1" variant={"outline"}>
        <FaGithub className="h-5 w-5" />
      </Button>
    </div>
  );
};
