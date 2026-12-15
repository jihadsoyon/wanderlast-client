'use server';

import { revalidatePath } from 'next/cache';

export const updateDestination = async (id, formData) => {
    const updatedData = Object.fromEntries(formData.entries());

    const res = await fetch(`http://localhost:5000/destinations/${id}`, {
        method: 'PATCH',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(updatedData),
    });

    const data = await res.json();

    if (data.modifiedCount > 0 || data.matchedCount > 0) {
        revalidatePath('/destinations');
        revalidatePath(`/destinations/${id}`);
    }

    return data;
};