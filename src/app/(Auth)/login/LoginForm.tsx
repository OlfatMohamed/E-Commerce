'use client'

import { Button } from '@/components/ui/button';
import { Form, FormField, FormItem, FormLabel, FormControl, FormDescription, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input';
import { useForm } from 'react-hook-form';

import {zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { toast } from "sonner";
import { useRouter } from 'next/navigation';
import {loginSchema, loginSchemaType} from "@/schema/login.schema";
import {signIn} from "next-auth/react"


export default function LoginForm() {

    const router =useRouter();
  const form = useForm<loginSchemaType>({
    defaultValues: {
     
      email: "",
      password: "",
    
     
    },
    resolver : zodResolver(loginSchema)
  }); 

 async function handleLogin(values:loginSchemaType ){
  
   const response = await signIn( "credentials", {
    email  : values.email,
    password : values.password,
    redirect : false,
    callbackUrl : "/"
   });
   console.log(response)
   if(response?.ok){

    toast.success("You Loged in Successfuly", {position: "top-center",duration:5000});
    window.location.href = "/"
   }else{
     toast.error(response?.error, {position: "top-center",duration:5000});
   }

   }

  return (
    <Form  {...form}>
        <form onSubmit={form.handleSubmit(handleLogin)}>


      {/* Email */}
      <FormField
        control={form.control}
        name="email"
        render={({ field }) => (
          <FormItem>
            <FormLabel>User Email:</FormLabel>
            <FormControl>
              <Input {...field} type="email" />
            </FormControl>
            <FormDescription />
            <FormMessage />
          </FormItem>
        )}
      />

      {/* Password */}
      <FormField
        control={form.control}
        name="password"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Password:</FormLabel>
            <FormControl>
              <Input {...field} type="password" />
            </FormControl>
            <FormDescription />
            <FormMessage />
          </FormItem>
        )}
      />

      <Button>Login</Button>
        </form>
    </Form>
  )
}
