import { notFound } from 'next/navigation';
import { members, getMember } from '@/data/members';
import { projectsOf } from '@/data/projects';
import Playground from '@/components/portfolios/Playground';
import Blueprint from '@/components/portfolios/Blueprint';
import Editorial from '@/components/portfolios/Editorial';
import Screens from '@/components/portfolios/Screens';

const styles = { playground: Playground, blueprint: Blueprint, editorial: Editorial, screens: Screens };

export const dynamicParams = false;
export const generateStaticParams = () => members.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }) {
  const member = getMember((await params).slug);
  if (!member) return {};
  return {
    title: `${member.name}, ${member.role}`,
    description: member.intro,
    alternates: { canonical: `/team/${member.slug}` },
    ...(member.sample && { robots: { index: false } }),
  };
}

export default async function Portfolio({ params }) {
  const member = getMember((await params).slug);
  if (!member) notFound();
  const Style = styles[member.style];
  const next = members[(members.indexOf(member) + 1) % members.length];
  return <Style member={member} projects={projectsOf(member.slug)} next={next} />;
}
