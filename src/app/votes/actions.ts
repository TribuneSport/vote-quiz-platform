"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function createPoll(formData: FormData) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/connexion");
  }

  const title = String(formData.get("title") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();

  const options = String(formData.get("options") ?? "")
    .split("\n")
    .map((option) => option.trim())
    .filter(Boolean);

  if (title.length < 3 || title.length > 150) {
    redirect("/votes/nouveau?erreur=titre");
  }

  if (description.length > 1000) {
    redirect("/votes/nouveau?erreur=description");
  }

  if (options.length < 2 || options.length > 8) {
    redirect("/votes/nouveau?erreur=options");
  }

  if (options.some((option) => option.length > 150)) {
    redirect("/votes/nouveau?erreur=longueur");
  }

  const { data: poll, error: pollError } = await supabase
    .from("polls")
    .insert({
      creator_id: user.id,
      title,
      description: description || null,
      status: "draft",
    })
    .select("id")
    .single();

  if (pollError || !poll) {
    redirect("/votes/nouveau?erreur=creation");
  }

  const { error: optionsError } = await supabase
    .from("poll_options")
    .insert(
      options.map((label, index) => ({
        poll_id: poll.id,
        label,
        position: index,
      }))
    );

  if (optionsError) {
    await supabase.from("polls").delete().eq("id", poll.id);
    redirect("/votes/nouveau?erreur=creation");
  }

  const { error: activationError } = await supabase
    .from("polls")
    .update({ status: "active" })
    .eq("id", poll.id);

  if (activationError) {
    await supabase.from("polls").delete().eq("id", poll.id);
    redirect("/votes/nouveau?erreur=creation");
  }

  revalidatePath("/votes");
  revalidatePath("/mon-espace");

  redirect("/votes?created=1");
}
