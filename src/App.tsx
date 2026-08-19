import { Home } from './pages/Home';
import { Reward } from './pages/Reward';

import { SoundProvider } from './shared/provider/SoundProvider';

import { BrowserRouter, Routes, Route } from 'react-router';
import './index.css';
import { EventProvider } from './shared/provider/EventProvider';

function App() {
  return (
    <SoundProvider>
      <EventProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
    
            <Route path='/reward' element={<Reward/>}/>
          </Routes>
        </BrowserRouter>
      </EventProvider>
    </SoundProvider>
  )
}

export default App;
