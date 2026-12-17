import { Link, useLocation, useNavigate } from 'react-router';
import BrandMark from './BrandMark';
import { useAuth } from '../context/AuthContext';
import { useApolloClient, useMutation } from '@apollo/client/react';
import { LogoutUserDocument } from '../generated/graphql';

type Props = {
  setModal: React.Dispatch<React.SetStateAction<'' | 'login' | 'signup' | 'job-form'>>;
};

function Header({ setModal }: Props) {
  const { user, setUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const isHomePage = location.pathname === '/';
  const client = useApolloClient();
  const [logoutMutate] = useMutation(LogoutUserDocument);

  const onSignOut = async () => {
    await logoutMutate();
    localStorage.removeItem('token');
    await client.clearStore();
    setUser(null);
    navigate('/');
  };

  return (
    <header className="topbar">
      <div className="nav-inner">
        <Link className="brand" to={'/'}>
          <BrandMark />
          <span>jobstack</span>
        </Link>

        <nav className={'nav-links'}>
          <button className={isHomePage ? 'nav-link active' : 'nav-link'} onClick={() => navigate('/')}>
            Find jobs
          </button>
        </nav>

        <div className="nav-actions">
          {user ? (
            <>
              <button className="avatar-btn" onClick={() => navigate('/dashboard')} title="Open dashboard">
                {user.name.charAt(0).toUpperCase()}
              </button>
              <button className="text-btn signout" onClick={onSignOut}>
                Log out
              </button>
            </>
          ) : (
            <>
              <button className="text-btn login-btn" onClick={() => setModal('login')}>
                Log in
              </button>
              <button className="button button-dark nav-signup" onClick={() => setModal('signup')}>
                Sign up <span>↗</span>
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
