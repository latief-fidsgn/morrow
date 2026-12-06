import { Composition } from 'remotion'
import { Site } from './Site'
import { desktop, mobile } from './plans'

export const Root = () => (
  <>
    <Composition id="desktop" component={Site} defaultProps={{ plan: 'desktop' as const }} width={1440} height={900} fps={30} durationInFrames={Math.round(desktop.duration * 30)} />
    <Composition id="mobile" component={Site} defaultProps={{ plan: 'mobile' as const }} width={390} height={844} fps={30} durationInFrames={Math.round(mobile.duration * 30)} />
  </>
)
