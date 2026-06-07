export type ThemeColors = {
  bone: string;
  paper: string;
  ink: string;
  muted: string;
  line: string;
  accent: string;
  clay: string;
  support: string;
};

export type ClientTheme = {
  id: string;
  clientName: string;
  productLabel: string;
  propertyLabel: string;
  accentName: string;
  colors: ThemeColors;
};

export const themeStorageKey = "stayguide-ia-client-theme-v1";
export const themeCookieName = "stayguide_client_theme";
export const themeChangeEventName = "stayguide-theme-change";

export const clientThemes: ClientTheme[] = [
  {
    id: "brisa-mediterranea",
    clientName: "StayGuide IA",
    productLabel: "Brisa Mediterránea",
    propertyLabel: "Apartamento Brisa Mediterránea",
    accentName: "Terracota Mojácar",
    colors: {
      bone: "245 238 223",
      paper: "251 247 237",
      ink: "36 27 21",
      muted: "116 104 93",
      line: "59 42 31",
      accent: "173 81 45",
      clay: "232 199 181",
      support: "114 128 109",
    },
  },
  {
    id: "costa-azul-homes",
    clientName: "Costa Azul Homes",
    productLabel: "Azul Guest Assist",
    propertyLabel: "Apartamento Las Salinas",
    accentName: "Azul mineral",
    colors: {
      bone: "242 239 229",
      paper: "250 248 240",
      ink: "28 34 36",
      muted: "96 105 103",
      line: "40 55 58",
      accent: "31 91 106",
      clay: "203 224 223",
      support: "158 94 64",
    },
  },
  {
    id: "sierra-verde-stays",
    clientName: "Sierra Verde Stays",
    productLabel: "Sierra Concierge",
    propertyLabel: "Casa Mirador del Valle",
    accentName: "Verde oliva",
    colors: {
      bone: "242 237 223",
      paper: "250 247 238",
      ink: "31 34 25",
      muted: "100 104 85",
      line: "43 48 35",
      accent: "92 110 74",
      clay: "214 222 194",
      support: "174 86 53",
    },
  },
];

export const defaultClientTheme = clientThemes[0];

const colorVariableByKey: Record<keyof ThemeColors, string> = {
  bone: "--color-bone",
  paper: "--color-paper",
  ink: "--color-ink",
  muted: "--color-muted",
  line: "--color-line",
  accent: "--color-accent",
  clay: "--color-clay",
  support: "--color-support",
};

export function findClientTheme(themeId: string | null | undefined): ClientTheme {
  return (
    clientThemes.find((theme) => theme.id === themeId) ?? defaultClientTheme
  );
}

export function readStoredClientThemeId(): string | null {
  if (typeof window === "undefined") {
    return null;
  }

  const cookieThemeId = readThemeCookie();
  if (cookieThemeId) {
    return cookieThemeId;
  }

  try {
    const storedThemeId = window.localStorage.getItem(themeStorageKey);
    if (storedThemeId) {
      return storedThemeId;
    }
  } catch {
    // Cookie fallback keeps the demo usable in restricted browser contexts.
  }

  return readThemeCookie();
}

export function persistClientThemeId(themeId: string): void {
  if (typeof window === "undefined") {
    return;
  }

  document.documentElement.dataset.persistedClientTheme = themeId;

  try {
    window.localStorage.setItem(themeStorageKey, themeId);
  } catch {
    // Cookie fallback keeps the selected theme across navigation.
  }

  document.cookie = `${themeCookieName}=${encodeURIComponent(
    themeId
  )}; path=/; max-age=31536000; SameSite=Lax`;
}

export function applyClientTheme(theme: ClientTheme): void {
  if (typeof document === "undefined") {
    return;
  }

  const rootStyle = document.documentElement.style;
  document.documentElement.dataset.clientTheme = theme.id;

  Object.entries(theme.colors).forEach(([key, value]) => {
    rootStyle.setProperty(colorVariableByKey[key as keyof ThemeColors], value);
  });
}

function readThemeCookie(): string | null {
  const cookie = document.cookie
    .split("; ")
    .find((item) => item.startsWith(`${themeCookieName}=`));

  if (!cookie) {
    return null;
  }

  return decodeURIComponent(cookie.split("=").slice(1).join("="));
}
