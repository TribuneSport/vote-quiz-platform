import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get("code");
  const next = requestUrl.searchParams.get("next");

  const destination =
    next && next.startsWith("/") && !next.startsWith("//")
      ? next
      : "/";

  if (!code) {
    return NextResponse.redirect(
      new URL("/connexion?erreur=confirmation", requestUrl.origin)
    );
  }

  const supabase = await createClient();

  const { error } = await supabase.auth.exchangeCodeForSession(code);

  if (error) {
    return NextResponse.redirect(
      new URL("/connexion?erreur=confirmation", requestUrl.origin)
    );
  }

  return NextResponse.redirect(new URL(destination, requestUrl.origin));
}
