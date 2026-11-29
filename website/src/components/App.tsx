import { styled, dark, fontFamily } from "../stitches.config";
import ReadingsPageContainer from "./readings/ReadingsPageContainer";
import AboutSheet from "./about/AboutSheet";
import { Route, Routes, useLocation, useNavigate } from "react-router-dom";
import SettingsPage from "./settings/SettingsPage";
import { useCallback, useEffect, useState } from "react";
import { Theme } from "../data/interfaces";
import { getTodaysDateKey } from "../data/dateKeyService";
import { pickDefaultTheme } from "../data/themeService";
import Footer from "./footer/Footer";
import NoReadings, { NotFound } from "./common/MessagePage";
import { getReadingsForDay } from "../data/readingsService";

const ThemeWrapper = styled("div", {
  background: "$background",
  fontFamily,
  minHeight: "100vh",
  display: "flex",
  flexDirection: "column",
  // medium and up: the panel is centred horizontally and sits at the top: 50px down (100px on desktop)
  "@medium": {
    background: "$pageBackground",
    alignItems: "center",
    justifyContent: "flex-start",
    // 50px from the top and at least 50px either side
    padding: "50px 50px 100px",
  },
  "@desktop": {
    paddingTop: "100px",
  },
  variants: {
    // a lone message centred on the page, no panel
    centred: {
      true: {
        alignItems: "center",
        justifyContent: "center",
        padding: "30px",
        "@medium": { justifyContent: "center", padding: "30px" },
        "@desktop": { paddingTop: "30px" },
      },
    },
  },
});

const Panel = styled("div", {
  flex: 1,
  display: "flex",
  flexDirection: "column",
  width: "100%",
  background: "$background",
  "@medium": {
    flex: "none",
    maxWidth: "500px",
    borderRadius: "24px",
    background: "$panelBackground",
    boxShadow: "0 0 0 1px $colors$panelRing, 0 0 100px $colors$panelGlow",
  },
});

const ContentWrapper = styled("div", {
  flex: 1,
  display: "flex",
  flexDirection: "column",
  padding: "20px 30px 20px",
  "@medium": {
    paddingBottom: "30px",
  },
});

const KNOWN_PATHS = ["/", "/about", "/settings"];

const App = () => {
  const [theme, setTheme] = useState(pickDefaultTheme()); 
  const [dateKey, setDateKey] = useState(getTodaysDateKey());

  function updateTheme(theme: Theme): void {
    setTheme(theme);
  }

  function updateDateKey(dateKey: string): void {
    setDateKey(dateKey);
  }

  const location = useLocation();
  const navigate = useNavigate();
  const closeAbout = useCallback(() => navigate("/"), [navigate]);
  // Back from "No readings yet" (eg. after paging past the last day): today's readings
  const backToToday = useCallback(() => {
    setDateKey(getTodaysDateKey());
    navigate("/");
  }, [navigate]);

  // Back from "Page not found": the root, leaving the date as it was
  const backToRoot = useCallback(() => navigate("/"), [navigate]);

  const readingsPage = (
              <ReadingsPageContainer
                theme={theme}
                updateTheme={updateTheme}
                dateKey={dateKey}
                updateDateKey={updateDateKey}
              />
  );

  // keep the page behind the app in step with the theme toggle
  useEffect(() => {
    const isDark = theme === Theme.EVENING;
    // index.html styles the page background from this, so overscroll and browser bars match
    document.documentElement.setAttribute("data-theme", isDark ? "evening" : "morning");
    document.querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", isDark ? "#000000" : "#ffffff");
  }, [theme]);

  const themeClass = theme === Theme.EVENING ? dark : "";

  // 404: any path the site doesn't have
  if (!KNOWN_PATHS.includes(location.pathname)) {
    return (
      <ThemeWrapper className={themeClass} centred>
        <NotFound onBack={backToRoot} />
      </ThemeWrapper>
    );
  }

  // No data for this day: just a message centred on the page, no panel or footer
  if (location.pathname !== "/settings" && !getReadingsForDay(dateKey)) {
    return (
      <ThemeWrapper className={themeClass} centred>
        <NoReadings dateKey={dateKey} onBack={backToToday} />
      </ThemeWrapper>
    );
  }

  return (
    <ThemeWrapper className={themeClass}>
      <Panel>
      <ContentWrapper>
        <Routes>
          <Route path="/settings" element={<SettingsPage />} />
          {/* "/" and "/about" (About opens as a sheet over the readings) share one route so the page isn't rebuilt */}
          <Route path="*" element={readingsPage} />
        </Routes>
      </ContentWrapper>
      </Panel>
      <Footer links={ [{to: "/about", label: "About"}] }/>
      <AboutSheet open={location.pathname === "/about"} onClose={closeAbout} />
    </ThemeWrapper>
  );
};

export default App;
