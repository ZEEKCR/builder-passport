import { eq } from "drizzle-orm";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";

import { db } from "@/lib/db";
import { consents } from "@/lib/db/schema";
import {
  createProfileForUser,
  getConsent,
  getProfile,
  getPublicProfile,
  setConsent,
  updateProfile,
  usernameIsAvailable,
} from "@/lib/profiles/service";
import { createTestDb, createUser, type TestDb } from "../helpers/db";

let test: TestDb;

beforeAll(async () => {
  test = await createTestDb();
});

afterAll(async () => {
  await test.close();
});

beforeEach(async () => {
  await test.reset();
});

describe("registro de perfil", () => {
  it("crea el perfil y guarda el consentimiento", async () => {
    const user = await createUser();

    const profile = await createProfileForUser({
      userId: user.id,
      name: user.name,
      email: user.email,
      username: "diego",
      shareWithSponsors: true,
    });

    expect(profile.username).toBe("diego");
    expect(await getConsent(user.id)).toBe(true);

    const [row] = await db
      .select()
      .from(consents)
      .where(eq(consents.userId, user.id));
    expect(row.accepted).toBe(true);
    expect(row.acceptedAt).toBeInstanceOf(Date);
  });

  it("guarda bio, stack, nivel e insignia dev", async () => {
    const user = await createUser();

    const profile = await createProfileForUser({
      userId: user.id,
      name: user.name,
      email: user.email,
      username: "ana_onboarding",
      shareWithSponsors: true,
      bio: "Construyo productos con IA.",
      skills: ["React", "Figma", "React"],
      experienceLevel: "expert",
      devBadge: true,
    });

    expect(profile.bio).toBe("Construyo productos con IA.");
    expect(profile.skills).toEqual(["React", "Figma"]);
    expect(profile.experienceLevel).toBe("expert");
    expect(profile.devBadge).toBe(true);

    const publicProfile = await getPublicProfile("ana_onboarding");
    expect(publicProfile?.experienceLevel).toBe("expert");
    expect(publicProfile?.devBadge).toBe(true);
    expect(publicProfile?.skills).toEqual(["React", "Figma"]);
  });

  it("genera un username único si el pedido ya existe", async () => {
    const first = await createUser();
    const second = await createUser();

    await createProfileForUser({
      userId: first.id,
      name: first.name,
      email: first.email,
      username: "builder",
      shareWithSponsors: false,
    });

    const profile = await createProfileForUser({
      userId: second.id,
      name: second.name,
      email: second.email,
      username: "builder",
      shareWithSponsors: false,
    });

    expect(profile.username).not.toBe("builder");
    expect(await usernameIsAvailable(profile.username)).toBe(false);
  });

  it("crea un username a partir del nombre cuando no se envía", async () => {
    const user = await createUser({ name: "Ana María Solís" });

    const profile = await createProfileForUser({
      userId: user.id,
      name: user.name,
      email: "ana@example.com",
      shareWithSponsors: false,
    });

    expect(profile.username).toMatch(/^[a-z0-9_]+$/);
    expect(profile.username.length).toBeGreaterThanOrEqual(3);
  });
});

describe("perfil", () => {
  it("actualiza los campos y las habilidades", async () => {
    const user = await createUser();
    await createProfileForUser({
      userId: user.id,
      name: user.name,
      email: user.email,
      username: "diego",
      shareWithSponsors: false,
    });

    const profile = await updateProfile(user.id, {
      username: "diego_diaz",
      bio: "Full stack",
      city: "San José",
      organization: "ZEEK",
      skills: ["React", "Node", "react"],
      githubUrl: "https://github.com/ddm140207",
      linkedinUrl: "",
      portfolioUrl: "",
      lookingForTeam: true,
    });

    expect(profile.username).toBe("diego_diaz");
    expect(profile.skills).toEqual(["React", "Node"]);
    expect(profile.lookingForTeam).toBe(true);
    expect(profile.city).toBe("San José");
  });

  it("no permite usar el username de otra persona", async () => {
    const first = await createUser();
    const second = await createUser();

    await createProfileForUser({
      userId: first.id,
      name: first.name,
      email: first.email,
      username: "tomado",
      shareWithSponsors: false,
    });
    await createProfileForUser({
      userId: second.id,
      name: second.name,
      email: second.email,
      username: "libre",
      shareWithSponsors: false,
    });

    await expect(
      updateProfile(second.id, {
        username: "tomado",
        bio: "",
        city: "",
        organization: "",
        skills: [],
        githubUrl: "",
        linkedinUrl: "",
        portfolioUrl: "",
        lookingForTeam: false,
      }),
    ).rejects.toMatchObject({ code: "username_taken" });
  });

  it("el perfil público no incluye correo ni datos privados", async () => {
    const user = await createUser({ name: "Diego Díaz" });
    await createProfileForUser({
      userId: user.id,
      name: user.name,
      email: user.email,
      username: "diego",
      shareWithSponsors: false,
    });

    const publicProfile = await getPublicProfile("DIEGO");

    expect(publicProfile).not.toBeNull();
    expect(publicProfile?.name).toBe("Diego Díaz");
    expect(publicProfile?.username).toBe("diego");
    expect(publicProfile).not.toHaveProperty("email");
    expect(publicProfile).not.toHaveProperty("userId");
  });

  it("permite cambiar el consentimiento", async () => {
    const user = await createUser();
    await createProfileForUser({
      userId: user.id,
      name: user.name,
      email: user.email,
      username: "diego",
      shareWithSponsors: true,
    });

    await setConsent(user.id, false);
    expect(await getConsent(user.id)).toBe(false);

    await setConsent(user.id, true);
    expect(await getConsent(user.id)).toBe(true);
  });

  it("getProfile devuelve el perfil de la persona", async () => {
    const user = await createUser();
    await createProfileForUser({
      userId: user.id,
      name: user.name,
      email: user.email,
      username: "diego",
      shareWithSponsors: false,
    });

    const profile = await getProfile(user.id);
    expect(profile?.username).toBe("diego");
  });
});
