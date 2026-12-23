"use server";

import { cookies } from "next/headers";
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

  const optionsText = String(formData.get("options") ?? "");

  const options = optionsText
    .split("\n")
    .map((option) => option.trim())
    .filter(Boolean);

  if (title.length < 3 || title.length > 150) {
    redirect("/votes/nouveau?error=title");
  }

  if (options.length < 2 || options.length > 8) {
    redirect("/votes/nouveau?error=options");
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
    redirect("/votes/nouveau?error=create");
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
    redirect("/votes/nouveau?error=options");
  }

  const { error: updateError } = await supabase
    .from("polls")
    .update({ status: "active" })
    .eq("id", poll.id);

  if (updateError) {
    redirect("/votes/nouveau?error=publish");
  }

  redirect(`/votes/${poll.id}`);
}

export async function submitVote(formData: FormData) {
  const supabase = await createClient();

  const pollId = String(formData.get("poll_id") ?? "");
  const optionId = String(formData.get("option_id") ?? "");

  if (!pollId || !optionId) {
    redirect("/votes");
  }

  const { data: poll } = await supabase
    .from("polls")
    .select("id")
    .eq("id", pollId)
    .eq("status", "active")
    .maybeSingle();

  if (!poll) {
    redirect("/votes");
  }

  const { data: option } = await supabase
    .from("poll_options")
    .select("id")
    .eq("id", optionId)
    .eq("poll_id", pollId)
    .maybeSingle();

  if (!option) {
    redirect(`/votes/${pollId}?error=invalid-option`);
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  let voterId: string | null = null;
  let voterToken: string | null = null;

  if (user) {
    voterId = user.id;
  } else {
    const cookieStore = await cookies();
    const existingToken = cookieStore.get("codeplay_voter")?.value;

    const validToken =
      existingToken &&
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
        existingToken
      );

    voterToken = validToken
      ? existingToken
      : crypto.randomUUID();

    if (!validToken) {
      cookieStore.set("codeplay_voter", voterToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 365,
      });
    }
  }

  const { error } = await supabase.from("poll_votes").insert({
    poll_id: pollId,
    option_id: optionId,
    voter_id: voterId,
    voter_token: voterToken,
  });

  if (error?.code === "23505") {
    redirect(`/votes/${pollId}?error=already-voted`);
  }

  if (error) {
    redirect(`/votes/${pollId}?error=vote-failed`);
  }

  redirect(`/votes/${pollId}?voted=1`);
}
