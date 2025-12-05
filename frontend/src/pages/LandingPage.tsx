import PageShell from '../components/PageShell';
import useAddToHomeScreen from '../hooks/useAddToHomeScreen';

const LandingPage = () => {
  const { isInstallable, install } = useAddToHomeScreen();

  const hero = (
    <section className="landing-hero">
      <div className="landing-hero-content">
        <h1 className="landing-hero-title">Clarisse Sports</h1>
        <p className="landing-hero-subtitle">
          Your elegant volleyball training companion. Track serving, spiking, blocking, setting, and defense with style.
        </p>
        <div className="landing-hero-actions">
          <button
            type="button"
            className="landing-hero-btn"
            onClick={() => {
              if (isInstallable) {
                install();
              } else {
                alert('Use your browser menu (⋮) > Install app to pin Clarisse Sports.');
              }
            }}
          >
            Install App
          </button>
          {!isInstallable && (
            <span className="landing-hero-tip">
              Tip: open in Chrome/Edge and use the browser install option if the prompt doesn't appear.
            </span>
          )}
        </div>
      </div>
    </section>
  );

  return <PageShell hero={hero}><div /></PageShell>;
};

export default LandingPage;

