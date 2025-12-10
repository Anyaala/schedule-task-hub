import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Label } from '@/components/ui/label';
import { useNavigate } from 'react-router-dom'; // Import useNavigate

export default function Login() {
  const [activeTab, setActiveTab] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false); // New loading state
  const [error, setError] = useState<string | null>(null); // New error state
  const navigate = useNavigate(); // Initialize useNavigate

  const handleLogin = async () => {
    setLoading(true);
    setError(null);
    try {
      // Replace with your actual login API endpoint
      const response = await fetch('http://localhost:3000/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Login failed');
      }

      const data = await response.json();
      // Assuming your backend returns a token
      localStorage.setItem('authToken', data.token);
      navigate('/dashboard'); // Redirect to dashboard on success
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSignUp = async () => {
    setLoading(true);
    setError(null);
    try {
      // Replace with your actual signup API endpoint
      const response = await fetch('http://localhost:3000/auth/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Sign up failed');
      }

      const data = await response.json();
      // Assuming your backend returns a token or confirmation
      localStorage.setItem('authToken', data.token); // Store token if signup also logs in
      navigate('/dashboard'); // Redirect to dashboard on success
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[url('/background.jpg')] bg-cover bg-center">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>
      <Card className="relative w-[400px] bg-white/20 backdrop-blur-lg shadow-2xl border border-white/30 rounded-xl overflow-hidden">
        <CardHeader className="flex flex-col items-center p-6">
          <img
            src="/e-crime-bureau-logo.png"
            alt="e-Crime Bureau Logo"
            className="h-20 w-20 mb-4 rounded-full border border-white/50"
          />
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2 rounded-full bg-white/30 border border-white/20 p-1">
              <TabsTrigger value="login" className="data-[state=active]:bg-white/80 rounded-full">
                Login
              </TabsTrigger>
              <TabsTrigger value="signup" className="data-[state=active]:bg-white/80 rounded-full">
                Sign Up
              </TabsTrigger>
            </TabsList>

            <TabsContent value="login">
              <CardTitle className="text-center text-2xl font-bold mb-4 text-white">Login</CardTitle>
              <CardContent className="space-y-4">
                {error && <p className="text-red-500 text-center">{error}</p>} {/* Display error message */}
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-white">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="m@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-white/20 text-white placeholder-white/70 border-white/30"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password" className="text-white">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="bg-white/20 text-white placeholder-white/70 border-white/30"
                  />
                </div>
                <Button className="w-full bg-blue-700 hover:bg-blue-600 text-white" onClick={handleLogin} disabled={loading}>
                  {loading ? 'Logging In...' : 'Login'}
                </Button>
              </CardContent>
            </TabsContent>

            <TabsContent value="signup">
              <CardTitle className="text-center text-2xl font-bold mb-4 text-white">Sign Up</CardTitle>
              <CardContent className="space-y-4">
                {error && <p className="text-red-500 text-center">{error}</p>} {/* Display error message */}
                <div className="space-y-2">
                  <Label htmlFor="email-signup" className="text-white">Email</Label>
                  <Input
                    id="email-signup"
                    type="email"
                    placeholder="m@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-white/20 text-white placeholder-white/70 border-white/30"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password-signup" className="text-white">Password</Label>
                  <Input
                    id="password-signup"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="bg-white/20 text-white placeholder-white/70 border-white/30"
                  />
                </div>
                <Button className="w-full bg-green-700 hover:bg-green-600 text-white" onClick={handleSignUp} disabled={loading}>
                  {loading ? 'Signing Up...' : 'Sign Up'}
                </Button>
              </CardContent>
            </TabsContent>
          </Tabs>
        </CardHeader>
      </Card>
    </div>
  );
}