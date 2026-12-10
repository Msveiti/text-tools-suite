import { lazy, Suspense, useEffect } from 'react';
const WordCounter = lazy(() => import('./pages/WordCounter'));
const CaseConverter = lazy(() => import('./pages/CaseConverter'));
const Contact = lazy(() => import('./pages/Contact'));
const LegalPage = lazy(() => import('./pages/LegalPage'));
const BlogPost = lazy(() => import('./pages/BlogPosts'));
const LoremIpsum = lazy(() => import('./pages/LoremIpsum'));
const TextDiff = lazy(() => import('./pages/TextDiff'));
const BlogIndex = lazy(() => import('./pages/BlogIndex'));
const VerbFinder = lazy(() => import('./pages/VerbFinder'));
const ReadabilityScorer = lazy(() => import('./pages/ReadabilityScorer'));
const WordFrequency = lazy(() => import('./pages/WordFrequency'));
const PassiveVoice = lazy(() => import('./pages/PassiveVoice'));
const ToneAnalyzer = lazy(() => import('./pages/ToneAnalyzer'));
const AdverbSpotter = lazy(() => import('./pages/AdverbSpotter'));
const SentenceLength = lazy(() => import('./pages/SentenceLength'));
const GrammarChecker = lazy(() => import('./pages/GrammarChecker'));
const NotFound = lazy(() => import('./pages/NotFound'));
const CharacterCounter = lazy(() => import('./pages/CharacterCounter'));
const NounFinder = lazy(() => import('./pages/PosFinder').then((m) => ({ default: m.NounFinder })));
const AdjectiveFinder = lazy(() => import('./pages/PosFinder').then((m) => ({ default: m.AdjectiveFinder })));
const PartsOfSpeech = lazy(() => import('./pages/PosFinder').then((m) => ({ default: m.PartsOfSpeech })));
const ToolGuide = lazy(() => import('./components/ToolGuide'));
import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

// --- ADD THIS COMPONENT ---
const AnalyticsTracker = () => {
  const location = useLocation();

  useEffect(() => {
    // gtag('config') runs in index.html with send_page_view:false, so this is
    // the only page_view - sent once per route change, including first load.
    const gtag = window.gtag;
    if (typeof gtag === 'function') {
      gtag('event', 'page_view', {
        page_path: location.pathname + location.search,
        page_location: window.location.href,
        page_title: document.title,
      });
    }
  }, [location]);

  return null;
};

/** Guide block, aligned with the tool content above it. */
const Guide = ({ slug }: { slug: string }) => (
  <div className="max-w-7xl mx-auto px-6">
    <ToolGuide slug={slug} />
  </div>
);

const RedirectOldLinks = () => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    // Check user agent here as well
    const isReactSnap = navigator.userAgent === 'ReactSnap';
    
    if (location.pathname.endsWith('.html') && !isReactSnap) {
      const newPath = location.pathname.replace('.html', '');
      navigate(newPath, { replace: true });
    }
  }, [location, navigate]);

  return null;
};

function App() {
  return (
    <Router>
      <AnalyticsTracker /> {/* --- ADDED THIS LINE HERE --- */}
      <RedirectOldLinks /> {/* ADD THIS HERE */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-indigo-600 focus:text-white focus:px-4 focus:py-2 focus:rounded-lg focus:font-bold"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main-content" className="min-h-screen bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto py-12">
          <Suspense fallback={<div className="min-h-[60vh]" />}><Routes>
            {/* Tools: each page is followed by its crawlable how-to + FAQ guide */}
            <Route path="/" element={<><WordCounter /><Guide slug="word-counter" /></>} />
            <Route path="/character-counter" element={<><CharacterCounter /><Guide slug="character-counter" /></>} />
            <Route path="/case-converter" element={<>
              <CaseConverter
                seoTitle="Case Converter: Upper, Lower, Title & Sentence Case"
                seoDescription="Convert text to uppercase, lowercase, sentence case or title case in one click. Fix Caps Lock text and format headings instantly. Free, no signup."
              />
              <Guide slug="case-converter" />
            </>} />
            <Route path="/text-diff" element={<><TextDiff /><Guide slug="text-diff" /></>} />
            <Route path="/verb-finder" element={<><VerbFinder /><Guide slug="verb-finder" /></>} />
            <Route path="/noun-finder" element={<><NounFinder /><Guide slug="noun-finder" /></>} />
            <Route path="/adjective-finder" element={<><AdjectiveFinder /><Guide slug="adjective-finder" /></>} />
            <Route path="/parts-of-speech" element={<><PartsOfSpeech /><Guide slug="parts-of-speech" /></>} />
            <Route path="/readability-scorer" element={<><ReadabilityScorer /><Guide slug="readability-scorer" /></>} />
            <Route path="/word-frequency" element={<><WordFrequency /><Guide slug="word-frequency" /></>} />
            <Route path="/passive-voice" element={<><PassiveVoice /><Guide slug="passive-voice" /></>} />
            <Route path="/tone-analyzer" element={<><ToneAnalyzer /><Guide slug="tone-analyzer" /></>} />
            <Route path="/adverb-spotter" element={<><AdverbSpotter /><Guide slug="adverb-spotter" /></>} />
            <Route path="/sentence-length" element={<><SentenceLength /><Guide slug="sentence-length" /></>} />
            <Route path="/grammar-checker" element={<><GrammarChecker /><Guide slug="grammar-checker" /></>} />
            <Route path="/lorem-ipsum" element={<><LoremIpsum /><Guide slug="lorem-ipsum" /></>} />

            {/* Blog */}
            <Route path="/blog" element={<BlogIndex />} />
            <Route path="/blog/:slug" element={<BlogPost />} />

            {/* Support & Legal */}
            <Route path="/contact" element={<Contact />} />
            
            <Route path="/privacy" element={
              <LegalPage 
                title="Privacy Policy" 
                lastUpdated="Jan 22, 2026" 
                path="/privacy"
              >
                <p>VerboMetrics respects your privacy. All text is processed locally in your browser and is never stored on our servers.</p>
              </LegalPage>
            } />
            
            <Route path="/terms" element={
              <LegalPage 
                title="Terms of Service" 
                lastUpdated="Jan 22, 2026" 
                path="/terms"
              >
                <p>By using VerboMetrics, you agree that we are not responsible for any errors in word or character counts.</p>
              </LegalPage>
            } />

            {/* CATCH-ALL: unknown URLs render a real 404 page (noindex) */}
            <Route path="*" element={<NotFound />} />
          </Routes></Suspense>
        </div>
      </main>
      <Footer />
    </Router>
  );
}

export default App;