import { createServerClient } from "@supabase/ssr";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function middleware(req: NextRequest) {
  const pathname = req.nextUrl.pathname;

  const sellerRoutes = ["/dashboard"];
  const adminRoutes = ["/admin"];

  if (
    !sellerRoutes.some((route) => pathname.startsWith(route)) &&
    !adminRoutes.some((route) => pathname.startsWith(route))
  ) {
    return NextResponse.next();
  }

  // Supabase server client
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get: (key) => req.cookies.get(key)?.value,
        set: () => {},
        remove: () => {},
      },
    }
  );

  const { data } = await supabase.auth.getUser();
  const user = data.user;

  if (!user) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  const role = user.user_metadata?.role;

  if (sellerRoutes.some((route) => pathname.startsWith(route))) {
    if (role !== "seller") {
      return NextResponse.redirect(new URL("/home", req.url));
    }
  }

  if (adminRoutes.some((route) => pathname.startsWith(route))) {
    if (role !== "admin") {
      return NextResponse.redirect(new URL("/home", req.url));
    }
  }

  return NextResponse.next();
}
