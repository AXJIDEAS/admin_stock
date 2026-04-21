"use client";

import {useUser} from "@clerk/nextjs";
import { Loading } from '@/components/ui/shared/loading';
import { login } from './components';
import {HomePage} from "./(panel)/products/home";

export default function Homepage() {
  const {isLoaded, isSignedIn, user} = useUser();


  if (!isLoaded) {
    return <Loading full />;
  }
  if (!isSignedIn){
    return login();
  }

    return <HomePage />;
}
