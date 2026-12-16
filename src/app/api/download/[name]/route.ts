import { NextResponse } from "next/server";

const FILES: Record<string, { path: string; filename: string }> = {
  "new-theme": {
    path: "Install_New_theme.bat",
    filename: "Install_New_theme.bat",
  },
  auto: {
    path: "scripts/Install_Auto.bat",
    filename: "Install_Auto.bat",
  },
  premium: {
    path: "scripts/Install_Prem.bat",
    filename: "Install_Prem.bat",
  },
  uninstall: {
    path: "Uninstall.bat",
    filename: "Uninstall.bat",
  },
};

export async function GET(
  _req: Request,
  context: { params: Promise<{ name: string }> }
) {
  const { name } = await context.params;
  const target = FILES[name];

  if (!target) {
    return NextResponse.json({ error: "Unknown file" }, { status: 404 });
  }

  const sources = [
    `https://cdn.jsdelivr.net/gh/Athulpk2005/Freelify@main/${target.path}`,
    `https://raw.githubusercontent.com/Athulpk2005/Freelify/main/${target.path}`,
  ];

  for (const url of sources) {
    try {
      const res = await fetch(url, { cache: "no-store" });
      if (!res.ok) continue;
      const body = await res.text();
      return new NextResponse(body, {
        status: 200,
        headers: {
          "Content-Type": "application/octet-stream",
          "Content-Disposition": `attachment; filename="${target.filename}"`,
          "Cache-Control": "no-store",
        },
      });
    } catch {
      // try next mirror
    }
  }

  return NextResponse.json(
    { error: "Failed to fetch installer from upstream" },
    { status: 502 }
  );
}
