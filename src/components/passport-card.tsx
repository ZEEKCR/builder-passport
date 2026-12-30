import Image from "next/image";

import { Avatar } from "@/components/avatar";
import { DevBadge } from "@/components/dev-badge";
import {
  experienceLevelLabel,
  type ExperienceLevel,
} from "@/lib/profiles/experience";

export function PassportCard({
  name,
  username,
  photoUrl,
  bio,
  skills,
  experienceLevel,
  devBadge,
}: {
  name: string;
  username: string;
  photoUrl: string | null;
  bio: string | null;
  skills: string[];
  experienceLevel: ExperienceLevel | null;
  devBadge: boolean;
}) {
  return (
    <section className="passport-preview passport-card">
      <div className="passport-top">
        <Image
          src="/brand/logo-horizontal-ink.svg"
          alt="ZEEK"
          width={120}
          height={46}
          unoptimized
          className="passport-logo logo-light"
        />
        <Image
          src="/brand/logo-horizontal-verde.svg"
          alt=""
          width={120}
          height={46}
          unoptimized
          className="passport-logo logo-dark"
        />
        <span>Builder Passport</span>
      </div>

      <div className="passport-body">
        <div className="passport-body-head">
          <Avatar src={photoUrl} name={name} size="lg" />
          <div>
            <p className="passport-name">{name}</p>
            <p className="passport-user">@{username}</p>
          </div>
        </div>

        <div className="passport-badges">
          {experienceLevel && !devBadge ? (
            <span className="badge badge-sent">
              {experienceLevelLabel(experienceLevel)}
            </span>
          ) : null}
          {devBadge ? <DevBadge /> : null}
          <span className="badge badge-open">Builder Challenge IID 2026</span>
        </div>

        {bio ? <p className="passport-bio">{bio}</p> : null}

        {skills.length > 0 ? (
          <div className="chips">
            {skills.map((skill) => (
              <span key={skill} className="chip">
                {skill}
              </span>
            ))}
          </div>
        ) : null}
      </div>

      <p className="passport-foot">Builder Challenge IID 2026 · ZEEK</p>
    </section>
  );
}
