import { GoogleLogin } from '@react-oauth/google';
import type { CredentialResponse } from '@react-oauth/google';
import useAuthStore from '../store/useAuthStore';

const GoogleAuthButton = () => {
  const loginWithGoogle = useAuthStore((state) => state.loginWithGoogle);

  const handleSuccess = async (response: CredentialResponse) => {
    if (response.credential) {
      await loginWithGoogle(response.credential);
    }
  };

  return (
    <div className="google-auth-wrapper">
      <GoogleLogin
        onSuccess={handleSuccess}
        onError={() => {
          console.error('Google login failed');
        }}
        useOneTap={false}
        locale="en"
      />
    </div>
  );
};

export default GoogleAuthButton;
