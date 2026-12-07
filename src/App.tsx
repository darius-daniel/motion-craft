import './App.css';
import { ScaleIn } from './components/ScaleIn';
import SlideIn from './components/SlideIn/SlideIn';
import picture from './assets/images/momo-dandadan-ken-5120x2880-23854.png';

export default function App() {
  return (
    <>
      {/* <SlideIn
        duration={1000}
        distance={200}
        slideDirection="fromLeft"
        fade={true}
      >
      </SlideIn> */}
      <ScaleIn duration={1000} delay={200} scaleFrom={0} scaleTo={1.0}>
        <h1>Sliding into the Screen</h1>
        <img src={picture} alt="" width={600} />
      </ScaleIn>
    </>
  );
}
