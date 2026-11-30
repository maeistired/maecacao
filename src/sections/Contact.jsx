import { Page, Heading, Script, Icon } from "../ui";
import { contactLinks } from "./contactLinks";
import CopyEmail from "./CopyEmail";
import s from "./Contact.module.css";

/**
 * Ends every page. The e-mail address is the main way in; other links sit below as buttons.
 * Empty profile fields are not shown. tone: background band (see Page).
 */
export default function Contact({ profile, tone }) {
  const links = contactLinks(profile);
  const email = links.find((l) => l.key === "email");
  const others = links.filter((l) => l.key !== "email");
  return (
    <Page id="contact" label="Contact" meta={profile.location} tone={tone}>
      <div className={s.grid}>
        <div className={s.thanks}>
          <Heading size="lg" accent={<>Thank<span className="sr-only"> you</span></>} />
          <span className={s.you}><Script size="inherit" aria-hidden="true">you</Script></span>
          {profile.availability && (
            <p className={s.status}><span className={s.dot} aria-hidden="true" />{profile.availability}</p>
          )}
        </div>

        <div className={s.reach}>
          {email && (
            <>
              <p className={s.prompt}>Have a project, a role or a question? Write to me:</p>
              <div className={s.emailRow}>
                <a href={email.href} className={s.email}>{email.text}</a>
                <CopyEmail email={profile.email} className={s.pill} />
              </div>
            </>
          )}
          {(others.length > 0 || profile.resume) && (
            <ul className={s.pills}>
              {others.map((l) => (
                <li key={l.key}>
                  <a href={l.href} className={s.pill} {...(l.external ? { target: "_blank", rel: "noreferrer" } : {})}>
                    <span>{l.label}</span>
                    {l.external && <><Icon name="external" /><span className="sr-only">(opens in a new tab)</span></>}
                  </a>
                </li>
              ))}
              {profile.resume && (
                <li>
                  <a href={profile.resume} className={s.pill} download>
                    <span>Résumé (PDF)</span><Icon name="download" />
                  </a>
                </li>
              )}
            </ul>
          )}
        </div>
      </div>
    </Page>
  );
}
