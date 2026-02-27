"use client"

import React, { useActionState } from 'react';
import { ContactType } from '../_types/contact';
import { FiTrash, FiTrash2 } from 'react-icons/fi';

type DeleteButtonProps = {
    action: (prevState: any, formData: FormData) => Promise<any>;
    contact?: ContactType;
};
const DeleteButton =({ action, contact  }: DeleteButtonProps) => {
const [state, formAction] = useActionState(action,null);
    return (
        <form action={formAction}>
            <input type="hidden" name="id" value={contact?.id} />
            <button 
            type="submit" 
            className="flex items-center text-blue-600 gap-2 px-3 py-1 border border-blue-300 rounded-md hover:border-blue-400 hover:bg-blue-100"
            onClick={(e) => {
                if (!confirm("Are you sure you want to delete this contact ?")) {
                    e.preventDefault()

                }
                }
            }
            >
                <FiTrash2 className="text-red-500 text-lg" /> Delete
            </button>
        </form>
    );
};

export default DeleteButton;

