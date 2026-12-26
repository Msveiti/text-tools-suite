import { Link } from 'react-router-dom';
import LegalPage from './LegalPage';

// Every statement here describes what the site really does. Update this page
// (and the date) when analytics, fonts, hosting, the contact form or ads change.
const PrivacyPolicy = () => (
  <LegalPage
    title="Privacy Policy"
    lastUpdated="Dec 27, 2026"
    path="/privacy"
    description="How VerboMetrics handles your data: your text is processed in your browser, plus what Google Analytics, cookies, fonts and hosting collect when you visit."
  >
    <p>
      This policy explains what happens to your information when you use verbometrics.com
      (“VerboMetrics”, “we”, “us”).
    </p>
    <ul>
      <li>The text you type or paste into our tools is processed in your browser. It is not sent to us.</li>
      <li>There are no accounts, and you do not need to give us your name or email to use the tools.</li>
      <li>We use Google Analytics, which sets cookies, to see how the site is used.</li>
      <li>We do not sell your personal information, and the site does not show ads.</li>
    </ul>

    <h2>The text you enter</h2>
    <p>
      All of our writing tools run on your own device. We do not upload, store or read the text you
      enter, and we do not send it to Google Analytics. The tools do not save your text either, so it
      is gone when you close or reload the page. If you press a Copy button, the text is placed on your
      device’s clipboard.
    </p>

    <h2>Google Analytics</h2>
    <p>
      We use Google Analytics 4 to learn which pages are useful and how people find them. When you
      visit, Google receives information such as:
    </p>
    <ul>
      <li>the pages you view, their addresses and titles, and the page that led you here</li>
      <li>actions such as scrolling, clicking a link to another site, or starting to fill in the contact form (not what you write in it)</li>
      <li>your browser, operating system, device type, screen size and language</li>
      <li>your IP address, which Google uses to estimate your approximate location</li>
      <li>a random ID, stored in a cookie, that tells visits from the same browser apart</li>
    </ul>
    <p>
      We see this information as reports about site use. Google keeps the visit data linked to that
      random ID for up to 14 months, and summary reports may be kept for longer. You can read{' '}
      <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">
        how Google uses information from sites that use its services
      </a>.
    </p>

    <h2>Cookies</h2>
    <p>The site uses two cookies, both set by Google Analytics:</p>
    <ul>
      <li><strong>_ga</strong> tells one browser from another.</li>
      <li><strong>_ga_P2JWKFVB39</strong> keeps track of your current visit.</li>
    </ul>
    <p>
      They last for up to two years after your latest visit, and some browsers remove them sooner. We do not use advertising
      cookies, and the tools do not need cookies to work.
    </p>

    <h2>Other services that receive your IP address</h2>
    <p>Your browser connects to these services to load the site, so they receive your IP address and basic browser details:</p>
    <ul>
      <li>
        <strong>GitHub Pages</strong> hosts the site. GitHub logs visitor IP addresses for security. See the{' '}
        <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener noreferrer">
          GitHub privacy statement
        </a>.
      </li>
      <li>
        <strong>Google Fonts</strong> supplies the site’s font. It does not set cookies. See the{' '}
        <a href="https://developers.google.com/fonts/faq/privacy" target="_blank" rel="noopener noreferrer">
          Google Fonts privacy FAQ
        </a>.
      </li>
    </ul>
    <p>These companies may process information in countries other than yours, including the United States.</p>

    <h2>When you contact us</h2>
    <p>
      The form on our <Link to="/contact/">contact page</Link> does not send anything to a server. It
      opens your own email app with the message filled in, and nothing reaches us until you send that
      email. We then receive your email address and whatever you wrote, in a Gmail inbox, and use it to
      reply to you and to improve the site. You can ask us to delete your messages at any time.
    </p>

    <h2>Your choices</h2>
    <ul>
      <li>You can delete or block cookies in your browser settings. Every tool will still work.</li>
      <li>
        You can stop Google Analytics on all sites with{' '}
        <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">
          Google’s opt-out browser add-on
        </a>{' '}
        or a content blocker.
      </li>
      <li>
        Depending on where you live, you may have the right to ask for a copy of your personal
        information, to have it corrected or deleted, or to object to its use. To do so, write to us
        through the <Link to="/contact/">contact page</Link>. You can also complain to your local data
        protection authority.
      </li>
    </ul>

    <h2>Children</h2>
    <p>
      VerboMetrics is a general writing site and is not directed at children under 13. We do not
      knowingly collect personal information from them.
    </p>

    <h2>Changes to this policy</h2>
    <p>
      If the way the site handles information changes, for example if we add advertising in the future,
      we will update this page and the date at the top.
    </p>
  </LegalPage>
);

export default PrivacyPolicy;
