import React from 'react';

type Props = {
  modal: '' | 'login' | 'signup' | 'job-form';
  setModal: React.Dispatch<React.SetStateAction<'' | 'login' | 'signup' | 'job-form'>>;
};

const AuthModal = ({ modal, setModal }: Props) => {
  const onLogin = () => {};

  return (
    <>
      <div className="modal-mark">{modal === 'login' ? '↗' : '✳'}</div>
      <div className="eyebrow muted">WELCOME TO JOBSTACK</div>
      <h2>{modal === 'login' ? 'Good to see you.' : "Let's get you started."}</h2>
      <p className="modal-subtitle">{modal === 'login' ? 'Pick up where your next chapter begins.' : 'A good next step starts with a little hello.'}</p>
      <form className="modal-form" onSubmit={onLogin}>
        {modal === 'signup' && (
          <label>
            Your name
            <input name="name" placeholder="Alex Morgan" required />
          </label>
        )}
        <label>
          Email address
          <input name="email" type="email" placeholder="you@example.com" required />
        </label>
        <label>
          Password
          <input name="password" type="password" placeholder="At least 8 characters" required minLength={8} />
        </label>

        {modal === 'signup' && (
          <label>
            I'm here as
            <select name="role">
              <option disabled>Select</option>
              <option value="candidate">I'm looking for a job</option>
              <option value="employer">I'm hiring</option>
            </select>
          </label>
        )}

        <button className="button button-purple full-button" type="submit">
          {modal === 'login' ? 'Log in' : 'Create account'} <span>↗</span>
        </button>
      </form>
      <p className="switch-auth">
        {modal === 'login' ? 'New around here?' : 'Already part of Jobstack?'}

        <button onClick={() => setModal(modal === 'login' ? 'signup' : 'login')}>{modal === 'login' ? 'Create an account' : 'Log in'}</button>
      </p>
    </>
  );
};

export default AuthModal;
