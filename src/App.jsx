import { useCallback, useEffect, useState } from 'react'
import DesktopWorkbench from './components/DesktopWorkbench'
import IntroPreloader from './components/IntroPreloader'
import MagneticInkBg from './components/MagneticInkBg'
import MobileRolodex from './components/MobileRolodex'
import Modals from './components/Modals'
import './App.css'

function useMobileLayout() {
  const [isMobile, setIsMobile] = useState(() => window.matchMedia('(max-width: 768px)').matches)

  useEffect(() => {
    const query = window.matchMedia('(max-width: 768px)')
    const update = (event) => setIsMobile(event.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  return isMobile
}

export default function App() {
  const isMobile = useMobileLayout()
  const [modal, setModal] = useState(null)
  const [introComplete, setIntroComplete] = useState(false)
  const completeIntro = useCallback(() => setIntroComplete(true), [])

  return (
    <>
      <MagneticInkBg />
      {introComplete && (isMobile
        ? <MobileRolodex onOpen={setModal} />
        : <DesktopWorkbench onOpen={setModal} />)}
      <Modals modal={modal} onClose={() => setModal(null)} />
      {!introComplete && <IntroPreloader onComplete={completeIntro} />}
    </>
  )
}
