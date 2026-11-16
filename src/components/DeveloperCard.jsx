import { Suspense, lazy } from 'react';
import { ArrowUpRight } from 'lucide-react';
import LatticeLoader from './LatticeLoader';
import { profile } from '../data';
const ProfileCard = lazy(() => import('./ProfileCard'));

export default function DeveloperCard({ theme = 'dark' }) {
  const light = theme === 'light';
  return <div className="developer-card-stage">
    <div className="developer-card-heading"><span>THE PERSON BEHIND THE CODE</span><ArrowUpRight size={19} aria-hidden="true"/></div>
    <Suspense fallback={<div className="card-loading"><LatticeLoader label="Loading developer card" color={light ? '#0b1530' : '#f4f1ea'}/></div>}>
      <ProfileCard className="developer-profile" name="Darshan Palkar" title="Software Developer" handle="DARSHAN120806" status="Open to internships" statusColor={light ? '#22c55e' : '#ff6a3d'} contactText="Let’s talk" avatarUrl={profile.portrait || '/portrait-placeholder.svg'} iconUrl="/profile-pattern.svg" miniAvatarUrl={profile.portrait || undefined} holo={0.45} glare={0.25} tiltStrength={12} parallax={8} radius={16} enableTilt intro showUserInfo enableMobileTilt={false} theme={light ? 'light' : 'dark'} backdropColor={light ? '#e9e1d3' : '#181818'} onContactClick={()=>{window.location.hash='contact';}}/>
    </Suspense>
    <div className="developer-card-footer"><span>{profile.portrait?'MOVE YOUR CURSOR TO EXPLORE':'PHOTO PLACEHOLDER · PORTRAIT COMING SOON'}</span><span>CLASS OF 2028</span></div>
  </div>;
}
