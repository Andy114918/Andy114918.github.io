import { Hero } from '@/components/sections/Hero'
import { Impact } from '@/components/sections/Impact'
import { Experience } from '@/components/sections/Experience'
import { GithubProjects } from '@/components/sections/GithubProjects'
import { Work } from '@/components/sections/Work'
import { FieldResults } from '@/components/sections/FieldResults'
import { Skills } from '@/components/sections/Skills'
import { Education, Credentials } from '@/components/sections/Credentials'
import { Research } from '@/components/sections/Research'
import { Press } from '@/components/sections/Press'
import { Journey } from '@/components/sections/Journey'
import { Community } from '@/components/sections/Community'
import { Contact } from '@/components/sections/Contact'

/**
 * Ordered the way a hiring manager reads: jobs, projects, skills, education and
 * certificates first; research, press and community after.
 */
export function Home() {
  return (
    <>
      <Hero />
      <Impact />
      <Experience />
      <GithubProjects />
      <Work />
      <Skills />
      <Education />
      <Credentials />
      <Research />
      <FieldResults />
      <Press />
      <Journey />
      <Community />
      <Contact />
    </>
  )
}
