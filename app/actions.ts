'use server'

import { revalidatePath } from 'next/cache'

export async function toggleWishlistAction(productId: number) {
  console.log(`Server Action: Product ${productId} updated in wishlist`);
  revalidatePath('/product');
  revalidatePath('/wishlist');
  return { success: true };
}


export async function updateProfileAction(formData: FormData) {
  const name = formData.get('name');
  const email = formData.get('email');


  console.log(`Updating Profile: ${name}, ${email}`);


  revalidatePath('/profile');

  return { success: true, message: "Profile updated!" };
  
}