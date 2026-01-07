import { Link } from 'react-router-dom';
import { useState } from 'react';
import usePost from '../hooks/usePost';
import './LoginPage.css';

const LoginPage = () => {
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const { post, loading, error } = usePost();

  const handleLogin = async (event) => {
    event.preventDefault(); // 버튼이 form 안에 있을 경우 대비
    let loginInfo = await post('/api/login', { userId, password });
    console.log(loginInfo);
    if (loginInfo.success) {
      console.log(loginInfo)
      if (user.level === 'M') {
        navigate('/notes');
      }else{
        navigate('/home');
      }
    } else{
      console.log(loginInfo);
    }

  };
  
  return (
    <div className="login-page">
      <section className="login-card">
        <div className="login-logo">
          <img src="lsd_logo.png" alt="LSD logo" />
        </div>
        <div className="login-header">
          {/* <p className="login-eyebrow">Welcome back</p> */}
          <h1>Log in</h1>
          <p className="login-subtitle">Sign in to continue.</p>
        </div>

        <form className="login-form">
          <label className="login-field">
            <span>ID</span>
            <input
              type="text"
              placeholder=""
              value={userId}
              onChange={event => setUserId(event.target.value)}
              required
            />
          </label>
          <label className="login-field">
            <span>Password</span>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={event => setPassword(event.target.value)}
              required
            />
          </label>
          <button className="login-button" onClick={handleLogin} type="submit" disabled={loading}>
            {loading ? 'Logging in...' : 'Log in'}
          </button>
        </form>
        {error && <p className="login-error">Login failed. Try again.</p>}

        {/* <div className="login-footer">
          <span>No account?</span>
          <Link className="login-link" to="/home">
            Continue as guest
          </Link>
        </div> */}
      </section>
    </div>
  );
};

export default LoginPage;
