import { Auth0Provider } from "@auth0/auth0-react";

const domain = "https://dev-5v0hp78o1zs6u11h.us.auth0.com";
const clientId = "h99dD0juhMmZWxNlVM4nZHV0MkgE4JoB";
const audience = "https://localhost:7043";

function AuthProvider({ children }) {
  return (
    <Auth0Provider
      domain={domain}
      clientId={clientId}
      authorizationParams={{
        redirect_uri: window.location.origin,
        audience: audience,
        prompt: "login",
      }}
    >
      {children}
    </Auth0Provider>
  );
}

export default AuthProvider;
