import { useState } from "react";
import { authService } from "../services/authService";

interface LoginProps {
    readonly onLoginSuccess: () => void;
}

export default function Login({ onLoginSuccess }: LoginProps) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    // Event Handler
    const handleSubmit = async (e: React.SubmitEvent) => {
        e.preventDefault(); // Stops the browser from reloading the page
        setIsLoading(true);
        setError('');

        try {
            // Send credentials
            await authService.login({ email, password });

            onLoginSuccess();
        } catch (err) {
            console.error("Login failed:", err);
            setError('Invalid email or password. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    // The UI
    return (
        <div style={{ maxWidth: '400px', margin: '50px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px', fontFamily: 'system-ui' }}>
            <h2>Login</h2>
            {error && <p style={{ color: 'red', fontWeight: 'bold' }}>{error}</p>}

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                <div>
                    <label htmlFor="emailInput" style={{ display: 'block', marginBottom: '5px' }}>Email</label>
                    <input
                        id="emailInput"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)} // As the user types, update React's memory
                        required
                        style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
                    />
                </div>
                <div>
                    <label htmlFor="passwordInput" style={{ display: 'block', marginBottom: '5px' }}>Password</label>
                    <input
                        id="passwordInput"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
                    />
                </div>
                <button
                    type="submit"
                    disabled={isLoading}
                    style={{ padding: '10px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                >
                    {isLoading ? 'Authenticating...' : 'Secure Login'}
                </button>
            </form>
        </div>
    )
}