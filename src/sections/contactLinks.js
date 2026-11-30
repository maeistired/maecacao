/** Ways to reach Mae, built from the profile. Empty fields are left out. */
export function contactLinks(profile) {
  return [
    profile.email && { key: "email", label: "E-mail", href: `mailto:${profile.email}`, text: profile.email },
    profile.phone && { key: "phone", label: "Phone", href: `tel:${profile.phone}`, text: profile.phone },
    profile.linkedin && { key: "linkedin", label: "LinkedIn", href: `https://${profile.linkedin}`, text: profile.linkedin, external: true },
    profile.github && { key: "github", label: "GitHub", href: `https://github.com/${profile.github}`, text: `github.com/${profile.github}`, external: true },
    profile.instagram && { key: "instagram", label: "Instagram", href: `https://instagram.com/${profile.instagram}`, text: `@${profile.instagram}`, external: true },
    profile.website && { key: "website", label: "Web", href: `https://${profile.website}`, text: profile.website, external: true },
  ].filter(Boolean);
}
