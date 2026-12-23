"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function updateProfile(formData: FormData) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/connexion");
  }

  const fullName = String(formData.get("full_name") ?? "").trim();

  if (!fullName || fullName.length > 100) {
    redirect("/profil?erreur=nom");
  }

  const { error } = await supabase
    .from("profiles")
    .update({ full_name: fullName })
    .eq("id", user.id);

  if (error) {
    redirect("/profil?erreur=enregistrement");
  }

  revalidatePath("/profil");
  revalidatePath("/mon-espace");

  redirect("/profil?modifie=1");
}
