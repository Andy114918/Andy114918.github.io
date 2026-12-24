import { Hero } from '@/components/sections/Hero'
import { Experience } from '@/components/sections/Experience'
import { GithubProjects } from '@/components/sections/GithubProjects'
import { Work } from '@/components/sections/Work'
import { Skills } from '@/components/sections/Skills'
import { Credentials } from '@/components/sections/Credentials'
import { Recognition } from '@/components/sections/Recognition'
import { Contact } from '@/components/sections/Contact'

/** Short by design: longer material sits behind "Show all" in its section. */
export function Home() {
  return (
    <>
      <Hero />
      <Experience />
      <GithubProjects />
      <Work />
      <Skills />
      <Credentials />
      <Recognition />
      <Contact />
    </>
  )
}
