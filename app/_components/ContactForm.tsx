"use client";

import React, { useActionState, useEffect } from "react";
import { ContactType } from "../_types/contact";
import { useRouter } from "next/navigation";

type ContactFormProps = {
  action: (prevState: any, formData: FormData) => Promise<any>;
  contact?: ContactType;
};

const ContactForm = ({ action, contact }: ContactFormProps) => {
  const router = useRouter();
  const [state, formAction] = useActionState(action, null);
  
  useEffect(() => {
    if (state?.success) {
      router.push("/contact");
    }
  }, [state, router]);

  return (
    <form action={formAction} className="space-y-4">
      
      <input type="hidden" name="id" value={contact?.id ?? ""} />

      <input
        name="name"
        type="text"
        defaultValue={contact?.name || ""}
        required
        className="border p-2 w-full"
        placeholder="Name"
      />

      <input
        name="email"
        type="email"
        defaultValue={contact?.email || ""}
        required
        className="border p-2 w-full"
        placeholder="Email"
      />

      {state?.error && (
        <div className="text-red-500 text-sm">{state.error}</div>
      )}

      <button className="bg-blue-600 text-white p-2 w-full">
        Save Contact
      </button>
    </form>
  );
};

export default ContactForm;