import { Outlet } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { MobileNavigation } from './MobileNavigation'
import { AudioPlayer } from './AudioPlayer/AudioPlayer'
import { useMusicPlayer } from '../contexts/MusicPlayerContext'

export function AppLayout() {
  const { currentSong } = useMusicPlayer()
  const hasPlayer = Boolean(currentSong)
  return (
    <div className="flex min-h-screen min-h-dvh">
      <Sidebar />
      <div className="flex min-h-screen min-h-dvh min-w-0 flex-1 flex-col">
        <main className={`mx-auto w-full max-w-7xl flex-1 app-content ${hasPlayer ? 'with-player' : ''}`}>
          <Outlet />
        </main>
      </div>
      <AudioPlayer />
      <MobileNavigation />
    </div>
  )
}
