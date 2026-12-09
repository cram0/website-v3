// Routing
import { Route, Routes } from "react-router";

// Pages
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import Resume from "./pages/Resume";
import Support from "./pages/Support";
import SussyColors from "./pages/SussyColors";
import YoutubeDisableSettings from "./pages/YoutubeDisableSettings";
import AmbientLightForTwitch from "./pages/AmbientLightForTwitch";

import MainLayout from "./layouts/MainLayout";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="resume" element={<Resume />} />
          <Route path="projects" element={<Projects />} />
          <Route path="support" element={<Support />} />
          <Route path="sussy-colors" element={<SussyColors />} />
          <Route
            path="youtube-disable-settings"
            element={<YoutubeDisableSettings />}
          />
          <Route
            path="ambient-light-for-twitch"
            element={<AmbientLightForTwitch />}
          />
        </Route>
      </Routes>
    </>
  );
}

export default App;
