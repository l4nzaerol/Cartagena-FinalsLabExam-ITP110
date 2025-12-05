import useAddToHomeScreen from '../hooks/useAddToHomeScreen';

const InstallBanner = () => {
  const { isInstallable, install } = useAddToHomeScreen();
  if (!isInstallable) return null;
  return (
    <div className="install-banner">
      <div>
        <strong>Install Clarisse Sports</strong>
        <p style={{ margin: 0, fontSize: '0.9rem', opacity: 0.9 }}>Pin your volleyball training tracker like a native app.</p>
      </div>
      <button className="primary-btn" onClick={install}>
        Install
      </button>
    </div>
  );
};

export default InstallBanner;

