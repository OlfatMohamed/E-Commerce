'use client'

import { Button } from '@/components/ui/button';
import { Form, FormField, FormItem, FormLabel, FormControl, FormDescription, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input';
import { useForm } from 'react-hook-form';
import {registerSchema, registerSchemaType} from "@/schema/register.schema";
import {zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { toast } from "sonner";
import { useRouter } from 'next/navigation';

export default function RegisterForm() {

    const router =useRouter();
  const form = useForm<registerSchemaType>({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      phone: "",
     
    },
    resolver : zodResolver(registerSchema)
  }); 

 async function handleRegister(values: registerSchemaType ){
    
 try{
      const resp =await axios.post('https://ecommerce.routemisr.com/api/v1/auth/signup', values);
   if(resp.data.message === "success"){
    toast.success("You Rgistered Successfuly", {position: "top-center",duration:5000})
  router.push('/login')
   }
 }
catch(err){
    
    toast.error(err.response.data.message, {position: "top-center",duration:5000})
   
}

  };

  return (
    <Form  {...form}>
        <form onSubmit={form.handleSubmit(handleRegister)}>
                  {/* Username */}
      <FormField
        control={form.control}
        name="name"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Username:</FormLabel>
            <FormControl>
              <Input {...field} type="text" />
            </FormControl>
            <FormDescription />
            <FormMessage />
          </FormItem>
        )}
      />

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

      {/* Confirm Password */}
      <FormField
        control={form.control}
        name="rePassword"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Confirm Password:</FormLabel>
            <FormControl>
              <Input {...field} type="password" />
            </FormControl>
            <FormDescription />
            <FormMessage />
          </FormItem>
        )}
      />

      {/* Phone */}
      <FormField
        control={form.control}
        name="phone"
        render={({ field }) => (
          <FormItem>
            <FormLabel>User Phone:</FormLabel>
            <FormControl>
              <Input {...field} type="tel" />
            </FormControl>
            <FormDescription />
            <FormMessage />
          </FormItem>
        )}
      />

      <Button>Register</Button>
        </form>
    </Form>
  )
}
