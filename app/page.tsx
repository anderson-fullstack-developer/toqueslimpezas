import CleaningSite from '@/components/cleaning-site'
import { DemoLocked } from '@/components/demo-locked'
import { business } from '@/lib/business'

// true = mostra a página "Website inativo" em vez da demonstração (enquanto a cliente não ativa o projeto).
const DEMO_LOCKED = true

export default function Page() {
  if (DEMO_LOCKED) return <DemoLocked business={business.name} />
  return <CleaningSite />
}
