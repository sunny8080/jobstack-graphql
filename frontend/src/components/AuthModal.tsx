import { useMutation } from '@apollo/client/react';
import React, { useEffect, useRef } from 'react';
import { LoginUserDocument, RegisterUserDocument } from '../generated/graphql';
import { useNavigate } from 'react-router';
import { useAuth } from '../context/AuthContext';

type Props = {
  modal: '' | 'login' | 'signup' | 'job-form';
  setModal: React.Dispatch<React.SetStateAction<'' | 'login' | 'signup' | 'job-form'>>;
};

const AuthModal = ({ modal, setModal }: Props) => {
  const [loginMutate, loginMutationObj] = useMutation(LoginUserDocument);
  const [registerMutate, registerMutationObj] = useMutation(RegisterUserDocument);
  const { setUser } = useAuth();

  const navigate = useNavigate();
  const formRef = useRef<HTMLFormElement>(null);

  const isLoading = loginMutationObj.loading || registerMutationObj.loading;
  const error = loginMutationObj.error || registerMutationObj.error;
  const authData = loginMutationObj.data?.login || registerMutationObj.data?.register;

  const onAuthSubmit = async (event: React.SubmitEvent) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget as HTMLFormElement);

    const email = formData.get('email')?.toString();
    const password = formData.get('password')?.toString();
    const name = formData.get('name')?.toString();
    const role = formData.get('role')?.toString();

    if (!email || !password) {
      return;
    }

    try {
      if (modal === 'login') {
        await loginMutate({
          variables: {
            input: {
              email,
              password,
            },
          },
        });
      } else if (modal === 'signup') {
        if (!name || !role) {
          return;
        }

        await registerMutate({
          variables: {
            input: {
              email,
              password,
              name,
              role,
            },
          },
        });
      }
    } catch (error) {
      // Apollo stores the error in the mutation result object
      // and handled above using local vars
    }
  };

  useEffect(() => {
    if (!authData) return;
    localStorage.setItem('token', authData.token);

    formRef.current?.reset();
    setModal('');
    setUser(authData.user);

    if (authData.user.role === 'EMPLOYER') {
      navigate('/dashboard');
    }
  }, [authData, navigate, setModal, setUser]);

  const switchAuth = () => {
    loginMutationObj.reset();
    registerMutationObj.reset();
    setModal(modal === 'login' ? 'signup' : 'login');
  };

  return (
    <>
      <div className="modal-mark">{modal === 'login' ? '↗' : '✳'}</div>
      <div className="eyebrow muted">WELCOME TO JOBSTACK</div>

      <h2>{modal === 'login' ? 'Good to see you.' : "Let's get you started."}</h2>

      <p className="modal-subtitle">{modal === 'login' ? 'Pick up where your next chapter begins.' : 'A good next step starts with a little hello.'}</p>

      <form className="modal-form" ref={formRef} onSubmit={onAuthSubmit}>
        {modal === 'signup' && (
          <label>
            Your name
            <input name="name" placeholder="Alex Morgan" autoComplete="name" required />
          </label>
        )}
        <label>
          Email address
          <input name="email" type="email" placeholder="you@example.com" autoComplete="email" required />
        </label>
        <label>
          Password
          <input name="password" type="password" placeholder="At least 8 characters" autoComplete={modal === 'login' ? 'current-password' : 'new-password'} required minLength={8} />
        </label>

        {modal === 'signup' && (
          <label>
            I'm here as
            <select name="role" defaultValue="" required>
              <option value="" disabled>
                Select
              </option>
              <option value="CANDIDATE">I'm looking for a job</option>
              <option value="EMPLOYER">I'm hiring</option>
            </select>
          </label>
        )}

        {error && <p className="error-message">{error.message}</p>}

        <button className="button button-purple full-button" type="submit">
          {isLoading ? 'Please wait...' : modal === 'login' ? 'Log in' : 'Create account'}
          {!isLoading && <span>↗</span>}
        </button>
      </form>

      <p className="switch-auth">
        {modal === 'login' ? 'New around here?' : 'Already part of Jobstack?'}
        &nbsp;
        <button type="button" onClick={switchAuth}>
          {modal === 'login' ? 'Create an account' : 'Log in'}
        </button>
      </p>
    </>
  );
};

export default AuthModal;
