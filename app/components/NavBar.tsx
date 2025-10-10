"use client"

import { checkAndAddUser } from "@/backend/action";

import { UserButton, useUser } from "@clerk/nextjs";
import { Share } from "lucide-react";
import React, { useEffect } from "react";

const NavBar = () => {
  const { user } = useUser();
  const email = user?.primaryEmailAddress?.emailAddress as string;
  const name = user?.fullName as string;

  useEffect(() => {
    const syncUser = async () => {
      try {
        await checkAndAddUser(email, name);
      } catch (error) {
        console.error("Erreur de synchronisation utilisateur :", error);
      }
    };

    if (!email) {
      return;
    }

    syncUser();
  }, [email, name]);
  return (
    <div className="px-5 md:px-[10%] mt-4 mb-10">
      <div className="justify-between flex  ">
        <div className="flex items-center mb-2">
          <div>
            <Share className="h-8 w-8 text-primary font-extrabold" />{" "}
          </div>
          <div className="ml-2">
            <span className="font-bold text-2xl ">
              sharing <span className="text-primary">links</span>
            </span>
          </div>
        </div>
        <div>
          <UserButton />
        </div>
      </div>
    </div>
  );
};

export default NavBar;
